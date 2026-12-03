// Transcription du contenu du portfolio WordPress fourni par Tan.
export const PROFILE = {
  name: 'Tan Latour',
  email: 'tandelatour@gmail.com',
  location: 'Nantes',
  welcome: ['Moi c’est Tan, développeur logiciel. La journée, je code chez ELA Software. Le soir… je code aussi (oui, je sais). Et quand il reste du temps, je dessine, je joue de la guitare ou j’enfile une cotte de mailles. Ce site range un peu tout ça au même endroit.'],
  about: [
    'Bonjour, moi c’est Tan. Je suis développeur logiciel, j’ai passé la trentaine et je vis près de Nantes.',
    'L’informatique, j’ai toujours été à l’aise avec. Mon premier PC, c’est ma grand-mère qui me l’a offert, et je crois que tout part un peu de là. Avant d’en faire mon métier, j’ai quand même eu quelques vies : des études de graphisme en Belgique, des années à dessiner pour les autres, et de l’animation d’évènements.',
    'En 2023, j’ai sauté le pas avec l’ENI de Nantes et le titre de Développeur Web & Web Mobile. Depuis août 2024, je suis développeur et technicien support chez ELA Software, où je travaille en C# et en React, sur des API et des microservices.',
    'Je ne fais pas que coder : je participe à la conception des projets et à l’analyse du besoin, et je parle souvent avec les clients pour faire évoluer le produit. Petit à petit, je me retrouve à jouer un peu le rôle de responsable produit. Et franchement, c’est en discutant avec les utilisateurs qu’on comprend ce qui marche vraiment.',
    'Et le soir, je continue. Ça fait des mois que j’enchaîne les projets perso : certains sont exposés ici, d’autres sont encore sur l’établi. C’est là que je teste, que je casse et que j’apprends le plus.',
    'De mes autres vies, je garde un œil pour les interfaces, et l’habitude de bien comprendre ce que les gens veulent avant de me lancer.',
    'À côté, je fais de la reconstitution médiévale avec l’Alliance des Lions d’Anjou, je lance des dés vingt autour d’une table de jeu de rôle, je joue aux jeux vidéo et je gratte la guitare.',
    'Rien de tout ça ne s’est fait seul : des profs, des collègues, des amis et ma famille m’ont appris énormément. Faites le tour, prenez votre temps.',
  ],
}

// Couleurs d'un projet : relevées sur son logo, elles teintent sa stèle de marbre et sa page.
export type ProjectBrand = { logo: string, /** Le logo contient déjà le nom du projet. */ wordmark?: boolean, deep: string, tint: string, vein: string, accent: string, glow: string, edge: string, seed: number }

// Étude de cas : chaque partie est facultative, la page n'affiche que ce qui est rédigé.
export type CaseStudy = {
  context?: string
  role?: string
  approach?: string[]
  challenges?: string
  outcome?: string
}

export type Project = {
  id: string
  title: string
  kind: string
  year: string
  /** Projet annoncé mais pas encore présenté : stèle « à venir », pas de lien externe. */
  draft?: boolean
  brand: ProjectBrand
  summary: string
  description: string
  links: { label: string, href: string }[]
  tags: string[]
  caseStudy?: CaseStudy
  /** Captures avant / après, comparées au curseur sur la page du projet. */
  beforeAfter?: { label: string, before: string, after: string }[]
}

export const PROJECTS: Project[] = [
  {
    id: 'site-perso', title: 'Ce site', kind: 'Portfolio · refonte', year: '2026',
    // Couleurs du site lui-même : marbre noir, veines et accents d'or.
    brand: { logo: '/media/logos/tan-latour.svg', deep: '#0a0705', tint: '#5c4426', vein: '#efd28a', accent: '#c99b42', glow: '#8a6427', edge: '#140e08', seed: 13 },
    summary: 'Mon portfolio, repris de zéro. Vous êtes dessus.',
    description: 'Mon premier portfolio tournait sous WordPress. Il faisait le travail, mais il ressemblait à beaucoup d’autres et ne disait pas grand-chose de moi. Je l’ai refait en React, avec une direction plus personnelle.',
    links: [], tags: ['React, TypeScript', 'Vite', 'Three.js', 'GSAP, Motion', 'React Bits'],
    caseStudy: {
      context: 'Mon premier portfolio tournait sous WordPress et Elementor. Il faisait le travail, mais il ressemblait à beaucoup d’autres et ne disait pas grand-chose de moi.',
      approach: [
        'Partir d’une direction artistique : une cathédrale gothique, du marbre noir, de l’or, et du code qui se décante en lettres.',
        'Tout coder en React et TypeScript avec Vite, sans CMS, pour garder la main sur chaque détail.',
        'Donner du mouvement avec GSAP et Motion, et un buste en 3D avec Three.js.',
        'Garder le site léger : images en WebP, et la 3D chargée pendant l’intro.',
      ],
      outcome: 'Le fond n’a pas tellement changé, la façon de le raconter, si. Les captures ci-dessous mettent l’ancienne version à côté de la nouvelle.',
    },
    beforeAfter: [
      { label: 'Accueil', before: '/media/projects/site-perso/avant-accueil.webp', after: '/media/projects/site-perso/apres-accueil.webp' },
      { label: 'À propos', before: '/media/projects/site-perso/avant-a-propos.webp', after: '/media/projects/site-perso/apres-a-propos.webp' },
      { label: 'Parcours', before: '/media/projects/site-perso/avant-parcours.webp', after: '/media/projects/site-perso/apres-parcours.webp' },
      { label: 'Projets', before: '/media/projects/site-perso/avant-projets.webp', after: '/media/projects/site-perso/apres-projets.webp' },
    ],
  },
  {
    id: 'pixels-coffee', title: 'Pixels Coffee', kind: 'Site vitrine · coffee shop', year: '2025',
    // Couleurs relevées sur le logo : ciel bleu, tasse blanche, lettres caramel et chocolat.
    brand: { logo: '/media/logos/pixels-coffee.png', wordmark: true, deep: '#07111a', tint: '#3c8fb8', vein: '#f3d8a8', accent: '#e0a861', glow: '#5fb6de', edge: '#0b1a24', seed: 31 },
    summary: 'Le site d’un coffee shop geek à Nantes, aujourd’hui fermé.',
    description: 'Pixels Coffee, c’était un café pop culture à Nantes : du pixel art partout, des recettes clins d’œil aux jeux vidéo et aux mangas, et des ateliers créatifs. J’ai monté leur site vitrine avec WordPress et Elementor : le lieu, la carte, les avis et les infos pratiques, dans l’esprit rétro du logo. Le café a fermé depuis, mais j’aimais bien ce projet.',
    links: [], tags: ['CMS : WordPress', 'Plugins : Elementor', 'Site Kit by Google'],
  },
  {
    id: 'alliance-des-lions-d-anjou', title: "Alliance des Lions D'Anjou", kind: 'Refonte web · association', year: '2024',
    // Couleurs relevées sur le logo : bleu de l'écu, or des lions, rouge de la bordure.
    brand: { logo: '/media/logos/alliance-lions-anjou.png', deep: '#060b18', tint: '#3a5da8', vein: '#fdc738', accent: '#fdc738', glow: '#3a5da8', edge: '#0b1430', seed: 7 },
    summary: 'Le site de mon association de reconstitution médiévale, refait de zéro.',
    description: 'L’ancien site datait de 2008 et ne s’affichait pas sur mobile. Il fallait aller vite, alors j’ai pris WordPress et Elementor plutôt que de tout coder à la main. On y trouve l’essentiel des activités de l’association.',
    links: [{ label: 'www.alliancedeslionsdanjou.fr', href: 'https://www.alliancedeslionsdanjou.fr/' }], tags: ['CMS : WordPress', 'Plugins : Elementor', 'Yoast SEO'],
  },
  {
    id: 'bookydou', title: 'BookyDou', kind: 'Application de gestion de livres', year: '2023',
    // Couleurs relevées sur le logo : fond chartreuse, livres crème, vert profond et vert feuille.
    brand: { logo: '', wordmark: true, deep: '#0b0b05', tint: '#8f8e3a', vein: '#e9e9a8', accent: '#cfcf5a', glow: '#a5a350', edge: '#151407', seed: 23 },
    summary: 'Mon premier vrai projet, né pendant mon stage.',
    description: 'Une application pour gérer sa collection de livres, sans prise de tête. On se crée un profil, on cherche un livre par son ISBN, et il rejoint sa bibliothèque. Pour la suite, j’aimerais ajouter le partage de collections et des recommandations de lecture.',
    links: [{ label: 'gitlab.com/Tandelatour/bookydou', href: 'https://gitlab.com/Tandelatour/bookydou' }], tags: ['MySQL', 'C#, HTML, CSS, JavaScript', 'ASP.NET Core', 'GitLab', 'Google Books API', 'Tesseract', 'jQuery'],
  },
  {
    id: 'plugin-asso', title: 'Plugin asso', kind: 'Plugin · association', year: 'À venir', draft: true,
    brand: { logo: '', deep: '#0a0705', tint: '#6b4a1f', vein: '#e3bc62', accent: '#c99b42', glow: '#8a6427', edge: '#140e08', seed: 41 },
    summary: 'Contenu à venir.', description: '', links: [], tags: [],
  },
  {
    id: 'le-hameau', title: 'Le Hameau', kind: 'Projet en cours', year: 'À venir', draft: true,
    brand: { logo: '', deep: '#09090a', tint: '#4d4741', vein: '#d8cfc2', accent: '#b9ab98', glow: '#5c544b', edge: '#121111', seed: 57 },
    summary: 'Contenu à venir.', description: '', links: [], tags: [],
  },
]

export const CV = {
  experience: [
    { period: 'Depuis août 2024', title: 'Développeur et Technicien Support', organisation: 'ELA Software', details: ['Développement C# et React', 'API et microservices', 'Conception de projet et analyse du besoin', 'Support utilisateurs, échanges réguliers avec les clients', 'Suivi et amélioration du produit, rôle proche du responsable produit', 'DevExpress, PostgreSQL'] },
    { period: 'De mai à juin 2023', title: 'Stage Développement', organisation: 'Chez un Développeur Freelance', details: ['Création du projet professionnel Bookydou en C# avec ASP.NET', 'Base de données MySQL, hébergée chez Hostinger (mutualisé)'] },
    { period: 'De mai 2017 à 2022', title: 'Artiste Tatoueur', organisation: '', details: ['Conseil et accompagnement clients', 'Conception de projets, dessins et réalisation de tatouages'] },
    { period: 'De 2015 à 2021', title: 'Coordinateur d’Événements et Animateur', organisation: '', details: ['Organisation des animations et gestion des équipes'] },
  ],
  education: [
    { period: 'De novembre 2022 à juin 2023', title: 'Formation Développeur Web et Web Mobile', organisation: 'ENI École Informatique – Nantes', details: ['Titre RNCP de niveau 5 reconnu par l’État (Bac +2)'] },
    { period: 'Juillet 2021 (France), Mai 2017 (Belgique)', title: 'Formation en Hygiène et Salubrité', organisation: 'Tatouage, piercing et maquillage permanent', details: [] },
    { period: 'De 2013 à 2016', title: 'Études Supérieures à La HEPH – Condorcet', organisation: 'St-Ghislain, Belgique · Section Arts appliqués, option Graphisme', details: [] },
    { period: '2011', title: 'CESS – ETH à St-Ghislain', organisation: 'Section Arts Plastiques, technique de qualification', details: [] },
  ],
}

// Accueil : un résumé de chaque chapelle, qui renvoie vers la page complète.
export const HOME = {
  about: {
    hook: ['Du code avant tout,', 'et pas mal de choses autour.'],
    facets: [
      { title: 'Le développeur', text: 'C#, React, API et microservices. Le jour chez ELA Software, le soir sur mes projets perso. J’essaie de faire des choses simples et solides.' },
      { title: 'L’œil en plus', text: 'Graphisme et dessin. J’ai gardé l’habitude de dessiner avant de construire, et ça aide pour les interfaces.' },
      { title: 'Le reconstituteur', text: 'Reconstitution médiévale, jeu de rôle, guitare. Ça m’occupe pas mal, et ça finit souvent par nourrir le reste.' },
    ],
  },
  contact: {
    title: 'Une quête à proposer ?',
    lead: 'Un projet, une question ou juste l’envie d’échanger : écrivez-moi, je réponds.',
  },
}
