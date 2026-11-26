// [1] Réglages et contenus éditables du site.
// Modifier ce fichier permet d'ajuster les trois vues sans toucher aux composants.

export const INTRO_SETTINGS = {
  startWidth: 36,
  startHeight: 20,
  startRadius: 40,
  mediaZoom: 1.35,
  scrollDistance: 1.2,
  holdDistance: 0.35,
  smoothing: 0.1,
}

export const LIGHT_PILLAR_SETTINGS = {
  topColor: '#8a6a05',
  bottomColor: '#3a331d',
  intensity: 0.7,
  rotationSpeed: 0.08,
  glowAmount: 0.002,
  pillarWidth: 10,
  pillarHeight: 0.3,
  noiseIntensity: 0,
  pillarRotation: 115,
  quality: 'high' as const,
}

export const SPLASH_CURSOR_SETTINGS = {
  DENSITY_DISSIPATION: 4.5,
  VELOCITY_DISSIPATION: 2.5,
  PRESSURE: 0.15,
  CURL: 0,
  SPLAT_RADIUS: 0.2,
  SPLAT_FORCE: 2000,
  COLOR_UPDATE_SPEED: 17,
  SHADING: false,
  COLOR: '#402d08',
  RAINBOW_MODE: false,
  TRANSPARENT: true,
}

export const NAVIGATION_ITEMS = [
  { label: 'À propos', href: '#a-propos' },
  { label: 'Mes projets', href: '#projets' },
  { label: 'Mes passions', href: '#passions' },
  { label: 'Contact', href: '#contact' },
]

export type SitePage = 'accueil' | 'a-propos' | 'projets' | 'passions' | 'contact'

type ContentBlock = {
  title: string
  text: string
}

export const PAGE_CONTENT: Record<SitePage, {
  title: string
  text?: string | string[]
  blocks?: ContentBlock[]
}> = {
  accueil: {
    title: 'Bienvenue !',
    text: [
      'Moi, c’est Tan Latour.',
      'Je suis développeur de métier, mais surtout curieux de beaucoup trop de choses.',
      'Je conçois des logiciels, j’imagine des solutions et j’essaie de créer des outils qui répondent réellement aux besoins.',
      'À côté de ça, je forge, je peins, je couds, je pratique l’escrime artistique… et je découvre régulièrement de nouvelles passions.',
      'Ce site rassemble mes projets, mon parcours et une partie de tout ce que j’aime créer.',
      'Je compte bien continuer à apprendre, créer et expérimenter aussi longtemps que possible.',
      'N’hésitez pas à me contacter pour vos projets ou simplement pour échanger.',
    ],
  },
  'a-propos': {
    title: 'À propos',
    text: 'Je développe des logiciels et j’aime explorer les idées à la frontière entre technique, création et reconstitution historique.',
  },
  projets: {
    title: 'Mes projets',
    text: 'Retrouve ici mes applications, expérimentations et projets en cours. Cette page est prête à accueillir leurs présentations.',
  },
  passions: {
    title: 'Mes passions',
    text: 'Code, création et reconstitution : des univers différents qui nourrissent la même envie de comprendre et de construire.',
  },
  contact: {
    title: 'Contact',
    text: 'Une idée, une question ou une envie de collaborer ? Cette page pourra contenir tes moyens de contact.',
  },
}

export const INTRODUCTION = {
  title: 'Bienvenue ici !',
  text: 'Moi, c’est Tan Latour. Je développe des logiciels, je crée, je touche à plein de disciplines — et je suis aussi passionné de reconstitution. Ce site, c’est mon terrain de jeu : tu y trouveras mes projets, mes explorations et les univers qui m’animent.',
}
