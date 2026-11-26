import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import * as THREE from 'three'
import { loadKintsugiMaps, loadRelic } from './relicAssets'
import type { KintsugiMaps } from './relicAssets'

type RelicVariant = 'points' | 'kintsugi'

/**
 * Pose imposée de l'extérieur (séquence pilotée par le défilement).
 * rotX / rotY en radians ; scale multiplie la taille de base ;
 * offsetX / offsetY en fractions de la demi-largeur / demi-hauteur visibles (−1 = bord gauche / bas).
 * breathe (facultatif, 0 → 1) ajoute une lente respiration de quelques degrés.
 */
export type RelicPose = { rotX: number, rotY: number, scale: number, offsetX: number, offsetY: number, breathe?: number }

type RelicViewerProps = {
  variant?: RelicVariant
  /** Quand elle est fournie, la relique suit cette pose et ne réagit plus à la souris. */
  pose?: RefObject<RelicPose>
  /** Libellé accessible du canvas. */
  label?: string
  className?: string
}

// Matériau PBR UV : les cartes suivent réellement la sculpture, comme dans un asset de jeu 3D.
function createKintsugiMaterial(maps: KintsugiMaps) {
  const material = new THREE.MeshPhysicalMaterial({
    map: maps.base,
    normalMap: maps.normal,
    roughnessMap: maps.roughness,
    metalnessMap: maps.metallic,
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
vec3 charcoal = blackStone;
vec3 blackGold = mix(vec3(.34, .105, .012), vec3(1.0, .68, .20), goldPatina);
vec3 gold = blackGold;
diffuseColor.rgb = mix(charcoal, gold, kintsugiGoldMask);
totalEmissiveRadiance += gold * kintsugiGoldMask * .035;
#endif`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
roughnessFactor = mix(.76 + mineralGrain * .18, .12 + (1. - goldPatina) * .16, kintsugiGoldMask);
metalnessFactor = mix(.05, .98, kintsugiGoldMask);`)
  }
  material.customProgramCacheKey = () => 'kintsugi-black-pbr-v5'
  return material
}

// Relique 3D : nuage de points ou pièce réparée, manipulable au clic maintenu.
export default function RelicViewer({ variant = 'points', pose, label, className = 'relic-viewer__canvas' }: RelicViewerProps) {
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
    renderer.toneMappingExposure = variant === 'kintsugi' ? 1.35 : 1.15
    // Posée, la scène est transparente : le fond (lueurs, nervures) appartient à la page.
    renderer.setClearColor('#080604', posed ? 0 : 1)
    renderer.domElement.setAttribute('aria-label', label ?? (variant === 'kintsugi' ? 'Relique 3D kintsugi : maintenir le clic et déplacer la souris pour la tourner' : 'Modèle 3D en points : maintenir le clic et déplacer la souris pour le tourner'))
    renderer.domElement.setAttribute('role', 'img')
    host.appendChild(renderer.domElement)

    const pivot = new THREE.Group()
    scene.add(pivot)
    if (variant === 'kintsugi') {
      const keyLight = new THREE.DirectionalLight('#ffffff', 2.4)
      keyLight.position.set(3, 4, 5)
      const rimLight = new THREE.DirectionalLight('#f2e2c2', 1.35)
      rimLight.position.set(-4, 1, -2)
      scene.add(new THREE.HemisphereLight('#9a9a9a', '#020202', 1.15), keyLight, rimLight)
    }
    let targetX = -.08
    let targetY = .35
    let frame = 0
    let dragging = false
    let pointerX = 0
    let pointerY = 0
    let scatterTarget = 0
    let scatterProgress = 0
    let scatterDistance = 0
    let baseScale = 1
    let hasPose = false
    let visible = true
    const clock = new THREE.Clock()
    const particleClouds: { geometry: THREE.BufferGeometry, home: Float32Array, drift: Float32Array }[] = []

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
    const toggleDisperse = (event: MouseEvent) => {
      if (variant !== 'points') return
      scatterTarget = scatterTarget > .5 ? 0 : 1
      event.stopPropagation()
    }
    renderer.domElement.addEventListener('dblclick', toggleDisperse)

    // Modèle et textures viennent du cache partagé (préchargés pendant l'intro) :
    // ils ne sont jamais libérés ici, seuls les matériaux et nuages propres à ce viewer le sont.
    let disposed = false
    let ownedMaps: KintsugiMaps | null = null
    Promise.all([loadRelic(), variant === 'kintsugi' ? loadKintsugiMaps() : Promise.resolve(null)]).then(([gltf, kintsugiMaps]) => {
      if (disposed) return
      // Copies propres à ce viewer (libérables sans toucher au cache) : la géométrie est recopiée,
      // les textures clonées partagent l'image déjà décodée.
      const relic = gltf.scene.clone(true)
      relic.updateMatrixWorld(true)
      let display: THREE.Object3D
      if (kintsugiMaps) {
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
        display = relic
      } else {
        const cloud = new THREE.Group()
        const coreMaterial = new THREE.PointsMaterial({ color: '#e7c77b', size: .02, sizeAttenuation: true, transparent: true, opacity: .7, depthWrite: false, blending: THREE.AdditiveBlending })
        const haloMaterial = new THREE.PointsMaterial({ color: '#b98232', size: .05, sizeAttenuation: true, transparent: true, opacity: .08, depthWrite: false, blending: THREE.AdditiveBlending })
        relic.traverse(node => {
          if (!(node instanceof THREE.Mesh)) return
          const source = node.geometry.getAttribute('position')
          if (!source) return
          const step = Math.max(1, Math.ceil(source.count / 18000))
          const positions: number[] = []
          const vertex = new THREE.Vector3()
          for (let index = 0; index < source.count; index += step) {
            vertex.fromBufferAttribute(source, index).applyMatrix4(node.matrixWorld)
            positions.push(vertex.x, vertex.y, vertex.z)
          }
          const geometry = new THREE.BufferGeometry()
          const home = new Float32Array(positions)
          const drift = new Float32Array(home.length)
          for (let index = 0; index < drift.length; index += 3) {
            const direction = new THREE.Vector3(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize()
            drift[index] = direction.x
            drift[index + 1] = direction.y
            drift[index + 2] = direction.z
          }
          geometry.setAttribute('position', new THREE.Float32BufferAttribute(home.slice(), 3))
          particleClouds.push({ geometry, home, drift })
          cloud.add(new THREE.Points(geometry, haloMaterial), new THREE.Points(geometry, coreMaterial))
        })
        display = cloud
      }

      const box = new THREE.Box3().setFromObject(display)
      const size = box.getSize(new THREE.Vector3())
      const center = box.getCenter(new THREE.Vector3())
      display.position.sub(center)
      pivot.add(display)
      const largestDimension = Math.max(size.x, size.y, size.z)
      scatterDistance = largestDimension * .9
      baseScale = 3.15 / largestDimension
      pivot.scale.setScalar(baseScale * (pose?.current ? pose.current.scale : 1))
    }).catch(error => console.error('Le modèle 3D n’a pas pu être chargé.', error))

    const render = () => {
      frame = 0
      const current = pose?.current
      if (current) {
        // Même amorti que le glisser : la pose cible est rejointe en douceur.
        // La première image s'y place directement (pas de dérive à l'arrivée sur #/parcours).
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
      if (particleClouds.length > 0 && Math.abs(scatterProgress - scatterTarget) > .001) {
        scatterProgress = THREE.MathUtils.lerp(scatterProgress, scatterTarget, .075)
        const force = scatterProgress * scatterProgress * scatterDistance
        particleClouds.forEach(({ geometry, home, drift }) => {
          const positions = geometry.getAttribute('position') as THREE.BufferAttribute
          for (let index = 0; index < home.length; index += 3) {
            positions.array[index] = home[index] + drift[index] * force
            positions.array[index + 1] = home[index + 1] + drift[index + 1] * force
            positions.array[index + 2] = home[index + 2] + drift[index + 2] * force
          }
          positions.needsUpdate = true
        })
      }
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
      renderer.domElement.removeEventListener('dblclick', toggleDisperse)
      // Tout ce qui est dans la scène appartient à ce viewer (copies) : le cache partagé reste intact.
      const disposedGeometries = new Set<THREE.BufferGeometry>()
      const disposedMaterials = new Set<THREE.Material>()
      scene.traverse(object => {
        if (!(object instanceof THREE.Points || object instanceof THREE.Mesh)) return
        if (!disposedGeometries.has(object.geometry)) {
          object.geometry.dispose()
          disposedGeometries.add(object.geometry)
        }
        const materials = Array.isArray(object.material) ? object.material : [object.material]
        materials.forEach(material => {
          if (disposedMaterials.has(material)) return
          material.dispose()
          disposedMaterials.add(material)
        })
      })
      if (ownedMaps) Object.values(ownedMaps).forEach(texture => texture.dispose())
      renderer.dispose()
      renderer.domElement.remove()
    }
    // La pose est lue à chaque image via sa ref : la changer ne recrée pas la scène.
  }, [variant, posed, label, pose])

  return <div ref={hostRef} className={className} />
}
