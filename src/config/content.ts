// Transcription du contenu du portfolio WordPress fourni par Tan.
export const PROFILE = {
  name: 'Tan Latour',
  role: 'Développeur logiciel, artiste pluridisciplinaire et passionné de reconstitution',
  email: 'tandelatour@gmail.com',
  phone: '(+33) 6 56 67 25 39',
  location: 'Nantes',
  secret: 'Je suis également un amateur de musique, pratiquant la guitare.',
  welcome: ['Je suis Tan Latour, développeur logiciel, artiste pluridisciplinaire et passionné de reconstitution. Explorez mes projets et découvrez mes univers.'],
  about: [
    'Bonjour, je suis Tan Latour, et j’ai récemment franchi la barre des 30 ans.',
    'En juin 2023, j’ai achevé ma formation et obtenu le titre en tant que Développeur Web & Web Mobile à l’ENI – Nantes.',
    'Mon parcours professionnel a débuté dans le monde du graphisme avant que je ne m’aventure dans l’univers du tatouage. Mon attirance pour l’informatique m’a finalement conduit à embrasser le développement web en faisant une reconversion professionnelle au sein de l’ENI – Nantes.',
    'Actuellement, je suis à la recherche d’une alternance en tant que Concepteur Développeur d’Applications. Mon objectif est de continuer à développer mes compétences et de rejoindre ma première entreprise dans ce domaine.',
    'En dehors du développement web, je suis passionné par la reconstitution historique, les jeux de rôle, les jeux vidéo, et je suis également un amateur de musique, pratiquant la guitare.',
    'N’hésitez pas à parcourir mon site pour en savoir plus sur mon travail et mes projets.',
  ],
  projectIntro: 'Découvrez mes réalisations de projets informatiques, où après une phase d’analyse et de conception, j’ai utilisé différentes technologies telles que C#, JavaScript, PostgreSQL, ASP.NET, ainsi que des outils comme WordPress et ses différents plugins. Choisissant les outils adaptés en fonction des projets, je me suis également chargé de la création de chartes graphiques, du maquettage, de la réalisation de logos et de travaux de vectorisation pour offrir une identité visuelle unique à chaque projet.',
  practices: ['Développement logiciel', 'Graphisme', 'Reconstitution historique', 'Jeux de rôle, jeux vidéo et guitare'],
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
  images: string[]
  brand: ProjectBrand
  summary: string
  description: string
  links: { label: string, href: string }[]
  tags: string[]
  caseStudy?: CaseStudy
}

export const PROJECTS: Project[] = [
  {
    id: 'alliance-des-lions-d-anjou', title: "Alliance des Lions D'Anjou", kind: 'Refonte web · association', year: '2024', images: ['/media/camp-night.jpg'],
    // Couleurs relevées sur le logo : bleu de l'écu, or des lions, rouge de la bordure.
    brand: { logo: '/media/logos/alliance-lions-anjou.png', deep: '#060b18', tint: '#3a5da8', vein: '#fdc738', accent: '#fdc738', glow: '#3a5da8', edge: '#0b1430', seed: 7 },
    summary: 'J’ai entrepris la refonte du site web de mon association de reconstitution médiévale.',
    description: 'L’ancien site, datant de 2008, était devenu obsolète et naturellement non adapté aux appareils mobiles. J’ai choisi d’utiliser WordPress et Elementor pour créer une nouvelle version, car le projet devait être déployé relativement rapidement. Vous y trouverez l’essentiel des activités de l’association.',
    links: [{ label: 'www.alliancedeslionsdanjou.fr', href: 'https://www.alliancedeslionsdanjou.fr/' }], tags: ['CMS : WordPress', 'Plugins : Elementor', 'Yoast SEO'],
  },
  {
    id: 'bookydou', title: 'BookyDou', kind: 'Application de gestion de livres', year: '2023', images: ['/media/portrait.jpg'],
    // Couleurs relevées sur le logo : fond chartreuse, livres crème, vert profond et vert feuille.
    brand: { logo: '', wordmark: true, deep: '#0b0b05', tint: '#8f8e3a', vein: '#e9e9a8', accent: '#cfcf5a', glow: '#a5a350', edge: '#151407', seed: 23 },
    summary: 'BookyDou est né pendant mon stage, mon premier projet professionnel personnel.',
    description: 'BookyDou est une application de gestion de collections de livres, conçue pour être simple et intuitive. Les fonctionnalités clés incluent la création de profils utilisateurs, la gestion des informations personnelles et la recherche de livres par ISBN. L’objectif ultime est d’offrir une solution complète pour la gestion des collections de livres, avec des fonctionnalités telles que le partage de collections et les recommandations de livres.',
    links: [{ label: 'gitlab.com/Tandelatour/bookydou', href: 'https://gitlab.com/Tandelatour/bookydou' }], tags: ['MySQL', 'C#, HTML, CSS, JavaScript', 'ASP.NET Core', 'GitLab', 'Google Books API', 'Tesseract', 'jQuery'],
  },
  {
    id: 'plugin-asso', title: 'Plugin asso', kind: 'Plugin · association', year: 'À venir', draft: true, images: [],
    brand: { logo: '', deep: '#0a0705', tint: '#6b4a1f', vein: '#e3bc62', accent: '#c99b42', glow: '#8a6427', edge: '#140e08', seed: 41 },
    summary: 'Présentation en préparation.', description: '', links: [], tags: [],
  },
  {
    id: 'le-hameau', title: 'Le Hameau', kind: 'Projet en cours', year: 'À venir', draft: true, images: [],
    brand: { logo: '', deep: '#09090a', tint: '#4d4741', vein: '#d8cfc2', accent: '#b9ab98', glow: '#5c544b', edge: '#121111', seed: 57 },
    summary: 'Présentation en préparation.', description: '', links: [], tags: [],
  },
]

export const CV = {
  experience: [
    { period: 'Depuis août 2024', title: 'Développeur et Technicien Support', organisation: 'ELA Software', details: ['Développement en C# et DevExpress', 'Gestion des données avec PostgreSQL'] },
    { period: 'De mai à juin 2023', title: 'Stage Développement', organisation: 'Chez un Développeur Freelance', details: ['Création du projet professionnel Bookydou en C# avec ASP.NET', 'Utilisation de PostgreSQL pour la gestion des données'] },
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
    hook: ['Des outils précis,', 'des univers vivants.'],
    facets: [
      { title: 'Le développeur', text: 'C#, ASP.NET, PostgreSQL et le web : des applications pensées pour l’usage.' },
      { title: 'L’artiste', text: 'Graphisme, tatouage, logos et chartes : le regard avant le code.' },
      { title: 'Le reconstituteur', text: 'Histoire vivante, jeux de rôle et guitare : les univers qui nourrissent le reste.' },
    ],
  },
  journey: {
    title: 'Du trait au code',
    lead: 'Dix ans de création visuelle, puis une reconversion vers le développement logiciel.',
    milestones: [
      { period: '2013 — 2016', title: 'Graphisme', detail: 'Arts appliqués, HEPH – Condorcet' },
      { period: '2017 — 2022', title: 'Tatouage', detail: 'Artiste tatoueur, de l’esquisse à la peau' },
      { period: '2023', title: 'ENI Nantes', detail: 'Développeur web & web mobile' },
      { period: 'Depuis 2024', title: 'ELA Software', detail: 'Développeur C# et support', current: true },
    ],
  },
  contact: {
    title: 'Une quête à proposer ?',
    lead: 'Un projet, une question ou une collaboration : la porte de la nef reste ouverte.',
  },
}

// Base extensible : ajouter un projet ou un article ici le rendra disponible aux deux expériences.
export const BLOG_POSTS = [
  { slug: 'en-construction', title: 'Les chroniques arrivent bientôt', excerpt: 'Cet espace accueillera des notes de création, des retours d’expérience et des fragments de projets.', date: 'À venir', category: 'Carnet' },
]
