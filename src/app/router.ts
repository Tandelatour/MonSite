import { useSyncExternalStore } from 'react'

// [1] Routage par adresses réelles (/a-propos/, /projets/bookydou/) : chaque page a sa propre URL
// indexable. Le build génère un fichier HTML par route, l'hébergeur les sert tels quels.
// « parcours » affiche la page À propos, directement à la hauteur du CV.
// « projets/<id> » ouvre l'étude de cas d'un projet.
export const ROUTES = {
  nave: '',
  about: 'a-propos',
  journey: 'parcours',
  projects: 'projets',
  contact: 'contact',
  legal: 'mentions-legales',
} as const

export type StaticRouteId = keyof typeof ROUTES
export type RouteId = StaticRouteId | 'project'
export type Route = { id: RouteId, slug?: string }

const STATIC_IDS = Object.keys(ROUTES) as (keyof typeof ROUTES)[]
const NAVIGATE = 'tan:navigate'

// Chemin brut (« projets/bookydou ») : chaîne stable, donc utilisable comme instantané React.
function readPath() {
  return window.location.pathname.replace(/^\/+|\/+$/g, '').replace(/\/index\.html$|^index\.html$/, '')
}

function subscribe(onChange: () => void) {
  window.addEventListener('popstate', onChange)
  window.addEventListener(NAVIGATE, onChange)
  return () => {
    window.removeEventListener('popstate', onChange)
    window.removeEventListener(NAVIGATE, onChange)
  }
}

export function usePath() {
  return useSyncExternalStore(subscribe, readPath, () => '')
}

export function parseRoute(path: string): Route {
  const [head, slug] = path.split('/')
  if (head === ROUTES.projects && slug) return { id: 'project', slug: decodeURIComponent(slug) }
  return { id: STATIC_IDS.find(id => ROUTES[id] === head) ?? 'nave' }
}

export function hrefOf(id: keyof typeof ROUTES) {
  return ROUTES[id] ? `/${ROUTES[id]}/` : '/'
}

export function projectHref(slug: string) {
  return `/${ROUTES.projects}/${encodeURIComponent(slug)}/`
}

// Page réellement affichée : « parcours » partage la page À propos.
export function pageOf(id: RouteId) {
  return id === 'journey' ? 'about' : id
}

export function navigate(href: string) {
  window.history.pushState(null, '', href)
  window.dispatchEvent(new Event(NAVIGATE))
}

// Démarrage : les anciens liens en hash (#/projets/bookydou) sont convertis en adresses réelles,
// puis les clics sur les liens internes changent de page sans recharger le site.
export function startRouter() {
  const { hash } = window.location
  if (hash.startsWith('#/')) {
    const path = hash.slice(2).split(/[?#]/)[0].replace(/\/+$/, '')
    window.history.replaceState(null, '', path ? `/${path}/` : '/')
  }

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const link = (event.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
    if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) return
    const target = new URL(link.href, window.location.href)
    if (target.origin !== window.location.origin || /\.[a-z0-9]+$/i.test(target.pathname)) return
    // Simple ancre sur la même page : le navigateur s'en charge.
    if (target.pathname === window.location.pathname && target.hash) return
    event.preventDefault()
    if (target.pathname + target.search !== window.location.pathname + window.location.search) navigate(target.pathname + target.search + target.hash)
  })
}
