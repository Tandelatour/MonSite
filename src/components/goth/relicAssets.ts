import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import type { GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js'

// Ressources de la relique, chargées une seule fois pour tout le site.
// Le préchargement démarre dès l'arrivée (pendant l'intro) ; les viewers réutilisent ensuite
// le même modèle et les mêmes textures, sans nouveau téléchargement ni décodage.

export type KintsugiMaps = { base: THREE.Texture, normal: THREE.Texture, roughness: THREE.Texture, metallic: THREE.Texture, ao: THREE.Texture, detail: THREE.Texture }

const KINTSUGI_FILES = {
  base: '/media/kintsugi-basecolor.png',
  normal: '/media/kintsugi-normal.png',
  roughness: '/media/kintsugi-roughness.png',
  metallic: '/media/kintsugi-metallic.png',
  ao: '/media/kintsugi-ao.png',
  detail: '/media/kintsugi-worn.png',
} as const

let relicPromise: Promise<GLTF> | null = null
let mapsPromise: Promise<KintsugiMaps> | null = null

export function loadRelic() {
  relicPromise ??= new GLTFLoader().loadAsync('/media/relic.glb').catch(error => {
    relicPromise = null // nouvel essai possible à la prochaine demande
    throw error
  })
  return relicPromise
}

export function loadKintsugiMaps() {
  mapsPromise ??= (async () => {
    const loader = new THREE.TextureLoader()
    const entries = await Promise.all(Object.entries(KINTSUGI_FILES).map(async ([key, url]) => [key, await loader.loadAsync(url)] as const))
    const maps = Object.fromEntries(entries) as KintsugiMaps
    Object.values(maps).forEach(texture => { texture.wrapS = THREE.RepeatWrapping; texture.wrapT = THREE.RepeatWrapping; texture.repeat.set(2.35, 2.35) })
    maps.base.colorSpace = THREE.SRGBColorSpace
    maps.detail.colorSpace = THREE.SRGBColorSpace
    return maps
  })().catch(error => {
    mapsPromise = null
    throw error
  })
  return mapsPromise
}

// Images des autres pages : simplement mises dans le cache du navigateur.
const PAGE_IMAGES = ['/media/portrait.jpg', '/media/camp-night.jpg', '/media/logos/alliance-lions-anjou.png', '/media/contact-manuscript-lorem.png']

let preloaded = false
export function preloadSite() {
  if (preloaded) return
  preloaded = true
  loadRelic().catch(() => {})
  loadKintsugiMaps().catch(() => {})
  PAGE_IMAGES.forEach(src => { const image = new Image(); image.decoding = 'async'; image.src = src })
}
