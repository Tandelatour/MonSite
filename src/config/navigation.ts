import type { StaticRouteId } from '../app/router'

// Glyphes de « chiffrement » : le code se décante en lettres, signature tech goth du site.
export const CODE_GLYPHS = '01{}[]<>/\\#*†✝︎=;'
export const GOLD = '#c99b42'
export const GOLD_LIGHT = '#efd28a'
export const NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']

// Les chapelles de la nef, dans l'ordre de la visite.
export const CHAPELS: { route: StaticRouteId, numeral: string, label: string, teaser: string }[] = [
  { route: 'about', numeral: 'I', label: 'À propos', teaser: 'Le développeur, l’artiste, le reconstituteur.' },
  { route: 'journey', numeral: 'II', label: 'Parcours', teaser: 'Du graphisme et du tatouage au code.' },
  { route: 'projects', numeral: 'III', label: 'Projets', teaser: 'Des outils pensés pour la forme et l’usage.' },
  { route: 'contact', numeral: 'IV', label: 'Contact', teaser: 'Écrire, appeler, échanger.' },
]
