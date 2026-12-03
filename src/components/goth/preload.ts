// Préchargement lancé dès l'arrivée (pendant l'intro) : « À propos » s'affiche ensuite sans attente.
// Three.js et la scène sont importés à la demande : ils ne pèsent pas sur le premier affichage.

const PAGE_IMAGES = ['/media/portrait.jpg', '/media/logos/alliance-lions-anjou.png', '/media/contact-manuscript-lorem.webp']

let preloaded = false
export function preloadSite() {
  if (preloaded) return
  preloaded = true
  import('./RelicScene').catch(() => {})
  import('./relicAssets').then(({ loadRelic, loadKintsugiMaps }) => {
    loadRelic().catch(() => {})
    loadKintsugiMaps().catch(() => {})
  }).catch(() => {})
  PAGE_IMAGES.forEach(src => { const image = new Image(); image.decoding = 'async'; image.src = src })
}
