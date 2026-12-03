import type { StaticRouteId } from '../app/router'

// Glyphes de « chiffrement » : le code se décante en lettres, signature tech goth du site.
export const CODE_GLYPHS = '01{}[]<>/\\#*†✝︎=;'
export const NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']

// Les chapelles de la nef, dans l'ordre de la visite.
export const CHAPELS: { route: StaticRouteId, numeral: string, label: string }[] = [
  { route: 'about', numeral: 'I', label: 'À propos' },
  { route: 'journey', numeral: 'II', label: 'Parcours' },
  { route: 'projects', numeral: 'III', label: 'Projets' },
  { route: 'contact', numeral: 'IV', label: 'Contact' },
]
