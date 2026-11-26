import { useSyncExternalStore } from 'react'

// [1] Routage en hash : aucune configuration serveur (GitLab Pages), liens partageables.
// « parcours » affiche la page À propos, directement à la hauteur du CV.
// « projets/<id> » ouvre l'étude de cas d'un projet.
export const ROUTES = {
  nave: '',
  about: 'a-propos',
  journey: 'parcours',
  projects: 'projets',
  contact: 'contact',
} as const

export type StaticRouteId = keyof typeof ROUTES
export type RouteId = StaticRouteId | 'project'
export type Route = { id: RouteId, slug?: string }

const STATIC_IDS = Object.keys(ROUTES) as (keyof typeof ROUTES)[]

// Chemin brut (« projets/bookydou ») : chaîne stable, donc utilisable comme instantané React.
function readPath() {
  return window.location.hash.replace(/^#\/?/, '').split(/[?#]/)[0].replace(/\/+$/, '')
}

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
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
  return '#/' + ROUTES[id]
}

export function projectHref(slug: string) {
  return `#/${ROUTES.projects}/${encodeURIComponent(slug)}`
}

// Page réellement affichée : « parcours » partage la page À propos.
export function pageOf(id: RouteId) {
  return id === 'journey' ? 'about' : id
}
