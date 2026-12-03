import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { loadKintsugiMaps, loadRelic } from './relicAssets'
import type { KintsugiMaps } from './relicAssets'
import type { RelicViewerProps } from './RelicViewer'

// Matériau PBR UV : les cartes suivent réellement la sculpture, comme dans un asset de jeu 3D.
// Rugosité et métal sont recalculés dans le shader (pierre mate / or poli) : pas de carte dédiée.
function createKintsugiMaterial(maps: KintsugiMaps) {
  const material = new THREE.MeshPhysicalMaterial({
    map: maps.base,
    normalMap: maps.normal,
    aoMap: maps.ao,
    color: '#ffffff',
    emissive: '#000000',
    metalness: .14,
    roughness: .76,
    // Vernis léger et diffus : la pierre reste satinée mais un peu plus mate.
    clearcoat: .08,
    clearcoatRoughness: .5,
    normalScale: new THREE.Vector2(1, 1),
  })
  material.onBeforeCompile = shader => {
    // La seconde texture n'ajoute que le grain minéral : les fissures restent
    // donc parfaitement pilotées par les maps PBR déjà alignées au modèle.
    shader.uniforms.kintsugiDetailMap = { value: maps.detail }
    shader.fragmentShader = shader.fragmentShader
      .replace('void main() {', 'uniform sampler2D kintsugiDetailMap;\nvoid main() {')
      .replace('#include <map_fragment>', `#ifdef USE_MAP
vec4 sampledDiffuseColor = texture2D( map, vMapUv );
vec3 mineralDetail = texture2D(kintsugiDetailMap, vMapUv * 1.08).rgb;
float kintsugiSignal = sampledDiffuseColor.r + sampledDiffuseColor.g - sampledDiffuseColor.b;
float kintsugiGoldMask = smoothstep(.20, .62, kintsugiSignal);
float mineralGrain = dot(mineralDetail, vec3(.299, .587, .114));
float goldPatina = smoothstep(.13, .72, mineralDetail.r - mineralDetail.b * .22);
vec3 blackStone = mix(vec3(.009, .010, .011), vec3(.075, .064, .050), mineralGrain * .68);
blackStone *= mix(.78, 1.12, sampledDiffuseColor.b);
vec3 gold = mix(vec3(.34, .105, .012), vec3(1.0, .68, .20), goldPatina);
diffuseColor.rgb = mix(blackStone, gold, kintsugiGoldMask);
totalEmissiveRadiance += gold * kintsugiGoldMask * .035;
#endif`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
roughnessFactor = mix(.76 + mineralGrain * .18, .12 + (1. - goldPatina) * .16, kintsugiGoldMask);
metalnessFactor = mix(.05, .98, kintsugiGoldMask);`)
  }
  material.customProgramCacheKey = () => 'kintsugi-black-pbr-v6'
  return material
}

// Halo doré derrière le buste : un dégradé radial peint une fois, posé sur un sprite qui suit la relique.
function createHaloTexture() {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const context = canvas.getContext('2d')!
  const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  gradient.addColorStop(0, 'rgba(255,255,255,1)')
  gradient.addColorStop(.35, 'rgba(255,255,255,.45)')
  gradient.addColorStop(.7, 'rgba(255,255,255,.1)')
  gradient.addColorStop(1, 'rgba(255,255,255,0)')
  context.fillStyle = gradient
  context.fillRect(0, 0, size, size)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

// Relique 3D kintsugi : suit une pose imposée, ou se manipule au clic maintenu.
export default function RelicScene({ pose, label, className }: RelicViewerProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const posed = pose !== undefined

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, 1, .1, 100)
    camera.position.set(0, .15, 6)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.35
    // Posée, la scène est transparente : le fond (lueurs, nervures) appartient à la page.
    renderer.setClearColor('#080604', posed ? 0 : 1)
    renderer.domElement.setAttribute('aria-label', label ?? 'Relique 3D kintsugi : maintenir le clic et déplacer la souris pour la tourner')
    renderer.domElement.setAttribute('role', 'img')
    host.appendChild(renderer.domElement)

    const pivot = new THREE.Group()
    scene.add(pivot)
    const keyLight = new THREE.DirectionalLight('#ffffff', 2.4)
    keyLight.position.set(3, 4, 5)
    const rimLight = new THREE.DirectionalLight('#f2e2c2', 1.35)
    rimLight.position.set(-4, 1, -2)
    scene.add(new THREE.HemisphereLight('#9a9a9a', '#020202', 1.15), keyLight, rimLight)
    // Lumière de vitrail : un projecteur chaud tombe d'en haut sur le buste et le suit dans ses déplacements.
    const spotLight = new THREE.SpotLight('#ffd89a', 5, 0, .42, .85, 0)
    spotLight.target = pivot
    scene.add(spotLight)
    // Le halo est rendu sans tone mapping : sa couleur reste l'or de la charte.
    const haloTexture = createHaloTexture()
    const haloMaterial = new THREE.SpriteMaterial({ map: haloTexture, color: '#c99b42', transparent: true, opacity: .32, depthWrite: false, toneMapped: false })
    const halo = new THREE.Sprite(haloMaterial)
    scene.add(halo)
    const placeLights = () => {
      const zoom = pivot.scale.x / baseScale
      spotLight.position.set(pivot.position.x + .8, pivot.position.y + 4.5, 3)
      halo.position.set(pivot.position.x, pivot.position.y + .2 * zoom, -1.4)
      halo.scale.setScalar(4.6 * zoom)
    }

    let targetX = -.08
    let targetY = .35
    let frame = 0
    let dragging = false
    let pointerX = 0
    let pointerY = 0
    let baseScale = 1
    let hasPose = false
    let visible = true
    const clock = new THREE.Clock()

    const resize = () => {
      const { width, height } = host.getBoundingClientRect()
      if (!width || !height) return
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
    }
    const observer = new ResizeObserver(resize)
    observer.observe(host)
    resize()

    const down = (event: PointerEvent) => {
      dragging = true
      pointerX = event.clientX
      pointerY = event.clientY
      renderer.domElement.setPointerCapture(event.pointerId)
      host.classList.add('is-dragging')
      event.stopPropagation()
    }
    const move = (event: PointerEvent) => {
      if (!dragging) return
      targetY += (event.clientX - pointerX) * .012
      targetX = THREE.MathUtils.clamp(targetX + (event.clientY - pointerY) * .008, -.55, .45)
      pointerX = event.clientX
      pointerY = event.clientY
    }
    const up = (event: PointerEvent) => {
      dragging = false
      if (renderer.domElement.hasPointerCapture(event.pointerId)) renderer.domElement.releasePointerCapture(event.pointerId)
      host.classList.remove('is-dragging')
    }
    if (!posed) {
      renderer.domElement.addEventListener('pointerdown', down)
      renderer.domElement.addEventListener('pointermove', move)
      renderer.domElement.addEventListener('pointerup', up)
      renderer.domElement.addEventListener('pointercancel', up)
    }

    // Modèle et textures viennent du cache partagé (préchargés pendant l'intro) :
    // ils ne sont jamais libérés ici, seuls le matériau, la géométrie et les textures clonées le sont.
    let disposed = false
    let ownedMaps: KintsugiMaps | null = null
    Promise.all([loadRelic(), loadKintsugiMaps()]).then(([gltf, kintsugiMaps]) => {
      if (disposed) return
      // Copies propres à ce viewer (libérables sans toucher au cache) : la géométrie est recopiée,
      // les textures clonées partagent l'image déjà décodée.
      const relic = gltf.scene.clone(true)
      const anisotropy = renderer.capabilities.getMaxAnisotropy()
      const maps = Object.fromEntries(Object.entries(kintsugiMaps).map(([key, texture]) => {
        const copy = texture.clone()
        copy.anisotropy = anisotropy
        return [key, copy]
      })) as KintsugiMaps
      ownedMaps = maps
      const material = createKintsugiMaterial(maps)
      relic.traverse(node => {
        if (!(node instanceof THREE.Mesh)) return
        node.geometry = node.geometry.clone()
        node.material = material
      })

      const box = new THREE.Box3().setFromObject(relic)
      const size = box.getSize(new THREE.Vector3())
      const center = box.getCenter(new THREE.Vector3())
      relic.position.sub(center)
      pivot.add(relic)
      baseScale = 3.15 / Math.max(size.x, size.y, size.z)
      pivot.scale.setScalar(baseScale * (pose?.current ? pose.current.scale : 1))
    }).catch(error => console.error('Le modèle 3D n’a pas pu être chargé.', error))

    const render = () => {
      frame = 0
      const current = pose?.current
      if (current) {
        // Même amorti que le glisser : la pose cible est rejointe en douceur.
        // La première image s'y place directement (pas de dérive à l'arrivée sur /parcours/).
        const elapsed = clock.getElapsedTime()
        const breathe = current.breathe ?? 0
        const halfHeight = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z
        const halfWidth = halfHeight * camera.aspect
        const ease = hasPose ? .12 : 1
        hasPose = true
        pivot.rotation.x = THREE.MathUtils.lerp(pivot.rotation.x, current.rotX + Math.sin(elapsed * .37) * .018 * breathe, ease)
        pivot.rotation.y = THREE.MathUtils.lerp(pivot.rotation.y, current.rotY + Math.sin(elapsed * .45) * .07 * breathe, ease)
        pivot.position.x = THREE.MathUtils.lerp(pivot.position.x, current.offsetX * halfWidth, ease)
        pivot.position.y = THREE.MathUtils.lerp(pivot.position.y, camera.position.y + current.offsetY * halfHeight, ease)
        pivot.scale.setScalar(THREE.MathUtils.lerp(pivot.scale.x, baseScale * current.scale, ease))
      } else {
        pivot.rotation.x = THREE.MathUtils.lerp(pivot.rotation.x, targetX, .12)
        pivot.rotation.y = THREE.MathUtils.lerp(pivot.rotation.y, targetY, .12)
      }
      placeLights()
      renderer.render(scene, camera)
      if (visible) frame = requestAnimationFrame(render)
    }
    render()

    // Hors de l'écran, plus aucun rendu : la boucle reprend dès que la scène réapparaît.
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !frame) frame = requestAnimationFrame(render)
    })
    visibility.observe(host)

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      visibility.disconnect()
      renderer.domElement.removeEventListener('pointerdown', down)
      renderer.domElement.removeEventListener('pointermove', move)
      renderer.domElement.removeEventListener('pointerup', up)
      renderer.domElement.removeEventListener('pointercancel', up)
      // Tout ce qui est dans la scène appartient à ce viewer (copies) : le cache partagé reste intact.
      const disposedMaterials = new Set<THREE.Material>()
      scene.traverse(object => {
        if (!(object instanceof THREE.Mesh)) return
        object.geometry.dispose()
        const materials = Array.isArray(object.material) ? object.material : [object.material]
        materials.forEach(material => {
          if (disposedMaterials.has(material)) return
          material.dispose()
          disposedMaterials.add(material)
        })
      })
      if (ownedMaps) Object.values(ownedMaps).forEach(texture => texture.dispose())
      haloMaterial.dispose()
      haloTexture.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
    // La pose est lue à chaque image via sa ref : la changer ne recrée pas la scène.
  }, [posed, label, pose])

  return <div ref={hostRef} className={className} />
}
