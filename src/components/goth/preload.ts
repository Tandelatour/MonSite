// Préchargement de « À propos » (relique 3D, textures) et des images des autres pages.
// Il attend que la page ait fini de charger et que le visiteur ait agi une première fois (clic sur
// « Entrer », toucher, défilement, touche), puis un moment calme du navigateur : sur téléphone,
// ces 3 à 4 Mo ne passent plus devant ce qui s'affiche tout de suite, et ne sont pas téléchargés
// par quelqu'un qui repart aussitôt.
// Avec le mode « économie de données », on ne précharge pas la 3D : elle se charge en ouvrant « À propos ».

const PAGE_IMAGES = ['/media/logos/alliance-lions-anjou.webp', '/media/contact-manuscript-lorem.webp']

type NetworkInfo = { saveData?: boolean, effectiveType?: string }

function whenIdle(task: () => void) {
  if ('requestIdleCallback' in window) window.requestIdleCallback(task, { timeout: 2500 })
  else setTimeout(task, 600)
}

function preloadNow() {
  const network = (navigator as Navigator & { connection?: NetworkInfo }).connection
  const slow = !!network && (network.saveData || /(^|-)2g$/.test(network.effectiveType ?? ''))
  if (!slow) {
    import('./RelicScene').catch(() => {})
    import('./relicAssets').then(({ loadRelic, loadKintsugiMaps }) => {
      loadRelic().catch(() => {})
      loadKintsugiMaps().catch(() => {})
    }).catch(() => {})
  }
  PAGE_IMAGES.forEach(src => { const image = new Image(); image.decoding = 'async'; image.src = src })
}

let preloaded = false
export function preloadSite() {
  if (preloaded) return
  preloaded = true
  const events = ['pointerdown', 'keydown', 'scroll', 'wheel', 'touchstart'] as const
  const pageLoaded = document.readyState === 'complete'
    ? Promise.resolve()
    : new Promise<void>(resolve => window.addEventListener('load', () => resolve(), { once: true }))
  const firstAction = new Promise<void>(resolve => {
    const onAction = () => {
      events.forEach(type => window.removeEventListener(type, onAction, true))
      resolve()
    }
    events.forEach(type => window.addEventListener(type, onAction, { capture: true, passive: true }))
  })
  Promise.all([pageLoaded, firstAction]).then(() => whenIdle(preloadNow))
}
