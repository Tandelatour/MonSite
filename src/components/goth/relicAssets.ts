import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import type { GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'

// Ressources de la relique, chargées une seule fois pour tout le site.
// Le préchargement démarre dès l'arrivée (pendant l'intro, voir preload.ts) ; les viewers réutilisent
// ensuite le même modèle et les mêmes textures, sans nouveau téléchargement ni décodage.
// Le modèle est compressé (EXT_meshopt_compression + quantification) : moins de 1 Mo au lieu de ~9 Mo.
// relic-2.glb : maillage allégé (291 000 → 116 000 triangles), sans différence visible à l'écran.

export type KintsugiMaps = { base: THREE.Texture, normal: THREE.Texture, ao: THREE.Texture, detail: THREE.Texture }

// Pas de carte de rugosité ni de métal : le shader kintsugi recalcule entièrement ces deux facteurs.
const KINTSUGI_FILES = {
  base: '/media/kintsugi-basecolor.webp',
  normal: '/media/kintsugi-normal.webp',
  ao: '/media/kintsugi-ao.webp',
  detail: '/media/kintsugi-worn-2.webp',
} as const

let relicPromise: Promise<GLTF> | null = null
let mapsPromise: Promise<KintsugiMaps> | null = null

export function loadRelic() {
  relicPromise ??= new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync('/media/relic-2.glb').catch(error => {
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
