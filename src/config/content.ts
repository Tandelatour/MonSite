// Transcription du contenu du portfolio WordPress fourni par Tan.
export const PROFILE = {
  name: 'Tan Latour',
  email: 'tandelatour@gmail.com',
  location: 'Nantes',
  welcome: ['Moi, c’est Tan. La journée, je développe des applications et je fais du support technique logiciel chez ELA Software. Le soir… je continue à fabriquer des trucs. Ça peut être une appli, un site, un projet de couture ou d’artisanat. Depuis peu, je me suis aussi mis à l’électronique. Quand je décroche du clavier, je joue de la guitare, je dessine, je fais du jeu de rôle ou je joue aux jeux vidéo. Et je fais de la reconstitution historique depuis 2009.'],
  about: [
    'Moi, c’est Tan. Je vis à Nantes et je suis développeur chez ELA Software depuis août 2024, avec un peu de support en plus. Je travaille sur un logiciel métier, en C# côté back et en TypeScript avec React côté front. J’ai aussi suivi une formation en IA, et ces outils font maintenant partie du quotidien : Claude au boulot, Codex à côté, et quelques modèles locaux que je teste avec Ollama.',
    'Il m’arrive aussi d’avoir des clients au téléphone ou par mail. Ils me racontent ce qui coince ou ce qui leur manque. Ça me donne des pistes pour corriger un bug et, parfois, une idée d’amélioration à creuser avec mon responsable. Et franchement, j’aime bien quand un client retrouve dans une nouvelle version un truc dont on avait parlé ensemble.',
    'J’ai eu mon premier ordi à 12 ans, et je crois que tout part un peu de là. Avant de me lancer dans le dev, j’ai étudié le graphisme en Belgique, fait du tatouage et bossé dans l’événementiel. J’imaginais les thèmes, j’engageais les prestataires et j’assurais aussi l’animation le jour J. En 2023, j’ai sauté le pas avec une formation en développement web à l’ENI de Nantes. Du graphisme, j’ai gardé le goût des interfaces et l’habitude de dessiner mes idées avant de me lancer.',
    'Le soir, je bricole des projets perso. Ça peut être une appli, un site, un projet de couture ou, depuis peu, de l’électronique. Certains sont ici, d’autres sont encore sur l’établi. Quand je lâche le clavier, je dessine, je gratte la guitare ou je lance des dés à vingt faces autour d’une table. Je fais aussi de la reconstitution médiévale depuis 2009.',
  ],
  /** Accroche de la page À propos. */
  aboutHook: ['Du dev avant tout,', 'et pas mal de choses autour.'],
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
  /** Absent de « La collection » (bande de l'accueil) : le projet reste sur la page Projets. */
  hiddenFromHome?: boolean
  brand: ProjectBrand
  summary: string
  description: string
  /** cta : texte du bouton, sinon « Voir le code » ou « Voir le site ». */
  links: { label: string, href: string, cta?: string }[]
  tags: string[]
  caseStudy?: CaseStudy
  /** Captures avant / après, comparées au curseur sur la page du projet. */
  beforeAfter?: { label: string, before: string, after: string, /** Une version « -800.webp » de chaque capture existe pour les téléphones. */ small?: boolean }[]
  /** Quelques images du projet, présentées comme des indices sur sa page. pixel : petit sprite agrandi sans flou. */
  clues?: { src: string, alt: string, width: number, height: number, pixel?: boolean }[]
  /** Dessins posés librement sur la page, sans cadre ; le premier remplace la stèle dans l'en-tête. text : phrase à côté du dessin. moving : version animée du dessin. Immobile au repos, il s'anime au clic, sort de l'écran par la droite et revient par la gauche. */
  drawings?: { src: string, alt: string, width: number, height: number, text?: string, moving?: string, /** Version allégée de l'image animée, pour les petits écrans. */ movingSmall?: string, /** Une version « -800.webp » existe pour les téléphones. */ small?: boolean }[]
}

export const PROJECTS: Project[] = [
  {
    id: 'mon-boulot', title: 'Mon boulot', kind: 'Pro · ELA Software', year: 'Depuis 2024',
    // Couleurs relevées sur le logo Quantiplan : verts sur marbre noir.
    brand: { logo: '/media/logos/quantiplan.webp', wordmark: true, deep: '#050806', tint: '#15823a', vein: '#b3cf5a', accent: '#67b231', glow: '#3aa635', edge: '#0a120c', seed: 23 },
    summary: 'Développeur chez ELA Software, un éditeur de logiciels pour les pros du bâtiment, près de Nantes. Mon terrain de jeu : Quantiplan.',
    description: 'Quantiplan est un logiciel de métré : architectes, économistes et bureaux d’études y importent leurs plans en PDF ou en DWG, calent l’échelle, puis relèvent longueurs, surfaces et quantités directement dessus, avant de les envoyer vers Multidoc ou Excel pour chiffrer le projet. J’ai une belle part d’autonomie sur le logiciel, et je travaille aussi sur le futur module de métré d’ELA Build, la version en ligne. À côté, je fais du support : les clients me disent ce qui les aide vraiment, et ça finit souvent dans le code.',
    links: [
      { label: 'Quantiplan', href: 'https://www.elasoftware.fr/logiciel/decouvrez-notre-logiciel-quantiplan', cta: 'Voir Quantiplan' },
      { label: 'ELA Software', href: 'https://www.elasoftware.fr/', cta: 'Voir ELA Software' },
    ],
    tags: ['C#, .NET', 'TypeScript, React', 'PostgreSQL', 'Support client'],
  },
  {
    id: 'bookydou', title: 'BookyDou', kind: 'Application de gestion de livres', year: 'Depuis 2023',
    // Couleurs relevées sur le logo : fond chartreuse, livres crème, vert profond et vert feuille.
    brand: { logo: '', wordmark: true, deep: '#0b0b05', tint: '#8f8e3a', vein: '#e9e9a8', accent: '#cfcf5a', glow: '#a5a350', edge: '#151407', seed: 23 },
    summary: 'Un projet né pendant mon stage, puis reparti sur de bonnes bases.',
    description: 'Une application pour gérer sa collection de livres, sans prise de tête. On scanne le code-barres d’un livre, ou on cherche un titre ou une série entière, et il rejoint sa bibliothèque. On note ses lectures, on partage ses collections avec d’autres. J’ai créé la première version pendant mon stage, en 2023. J’ai ensuite fait une refonte technique pour repartir sur de bonnes bases : une API en C#, une interface en React, et je suis allé jusqu’au déploiement et à l’appli qui s’installe sur le téléphone (PWA). En ce moment (décembre 2026), je la finalise, avec l’idée d’une sortie officielle en janvier 2027. Pour la suite, j’aimerais ajouter des recommandations de lecture.',
    links: [{ label: 'bookydou.com', href: 'https://bookydou.com/' }, { label: 'github.com/Tandelatour/bookydou', href: 'https://github.com/Tandelatour/bookydou' }], tags: ['C#, ASP.NET Core', 'React, TypeScript', 'MySQL, MariaDB', 'Firebase', 'PWA', 'Google Books, Open Library, BnF', 'Tesseract'],
  },
  {
    id: 'site-perso', title: 'Ce site', kind: 'Portfolio · refonte', year: '2026',
    // Couleurs du site lui-même : marbre noir, veines et accents d'or.
    brand: { logo: '/media/logos/tan-latour.svg', deep: '#0a0705', tint: '#5c4426', vein: '#efd28a', accent: '#c99b42', glow: '#8a6427', edge: '#140e08', seed: 13 },
    summary: 'Ça peut paraître étrange de parler de mon site sur mon site, mais j’avais envie de le faire parce qu’il montre le chemin que j’ai parcouru.',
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
      outcome: 'Le fond n’a pas tellement changé. La façon de le raconter, si. Les captures ci-dessous mettent l’ancienne version à côté de la nouvelle.',
    },
    beforeAfter: [
      { label: 'Accueil', before: '/media/projects/site-perso/avant-accueil.webp', after: '/media/projects/site-perso/apres-accueil.webp', small: true },
      { label: 'À propos', before: '/media/projects/site-perso/avant-a-propos.webp', after: '/media/projects/site-perso/apres-a-propos.webp', small: true },
      { label: 'Parcours', before: '/media/projects/site-perso/avant-parcours.webp', after: '/media/projects/site-perso/apres-parcours.webp', small: true },
      { label: 'Projets', before: '/media/projects/site-perso/avant-projets.webp', after: '/media/projects/site-perso/apres-projets.webp', small: true },
    ],
  },
  {
    id: 'pixels-coffee', title: 'Pixels Coffee', kind: 'Site vitrine · coffee shop', year: '2025',
    // Couleurs relevées sur le logo : ciel bleu, tasse blanche, lettres caramel et chocolat.
    brand: { logo: '/media/logos/pixels-coffee.webp', wordmark: true, deep: '#07111a', tint: '#3c8fb8', vein: '#f3d8a8', accent: '#e0a861', glow: '#5fb6de', edge: '#0b1a24', seed: 31 },
    summary: 'Le site d’un coffee shop geek à Nantes.',
    description: 'Pixels Coffee, c’était un café pop culture à Nantes : du pixel art partout, des recettes clins d’œil aux jeux vidéo et aux mangas, et des ateliers créatifs. J’ai monté leur site vitrine avec WordPress et Elementor : le lieu, la carte, les avis et les infos pratiques, dans l’esprit rétro du logo. Le café a fermé depuis, mais j’aimais bien ce projet.',
    links: [], tags: ['CMS : WordPress', 'Plugins : Elementor', 'Site Kit by Google'],
  },
  {
    id: 'alliance-des-lions-d-anjou', title: "Alliance des Lions D'Anjou", kind: 'Refonte web · association', year: '2024',
    // Couleurs relevées sur le logo : bleu de l'écu, or des lions, rouge de la bordure.
    brand: { logo: '/media/logos/alliance-lions-anjou.webp', deep: '#060b18', tint: '#3a5da8', vein: '#fdc738', accent: '#fdc738', glow: '#3a5da8', edge: '#0b1430', seed: 7 },
    summary: 'Le site de mon association de reconstitution médiévale, refait de zéro.',
    description: 'L’ancien site datait de 2008 et ne s’affichait pas sur mobile. Il fallait aller vite, alors j’ai pris WordPress et Elementor plutôt que de tout coder à la main. On y trouve l’essentiel des activités de l’association.',
    links: [{ label: 'www.alliancedeslionsdanjou.fr', href: 'https://www.alliancedeslionsdanjou.fr/' }], tags: ['CMS : WordPress', 'Plugins : Elementor', 'Yoast SEO'],
  },
  {
    id: 'plugin-asso', title: 'Plugin WP de gestion de contrats', kind: 'Plugin · association', year: 'À venir', draft: true,
    brand: { logo: '', deep: '#0a0705', tint: '#6b4a1f', vein: '#e3bc62', accent: '#c99b42', glow: '#8a6427', edge: '#140e08', seed: 41 },
    summary: 'Un plugin WordPress pour garder les coordonnées des clients, suivre les prestations de mon asso et générer les devis, contrats et factures.',
    description: 'Quand je m’occupais de la prospection pour mon asso de reconstitution, je cherchais des dates de campement et je suivais les prestations. Pour préparer les documents, on reprenait des fichiers Word à la main. J’ai donc développé un petit plugin WordPress qui regroupe les coordonnées des clients et les informations de chaque prestation. Depuis la fiche d’une prestation, on peut générer le devis, le contrat et la facture. L’idée, c’était de passer moins de temps à recopier les documents, d’éviter les coquilles de copier-coller et de voir rapidement où on en est pour chaque date.',
    links: [], tags: [],
  },
  {
    id: 'le-hameau', title: 'Le Hameau', kind: 'Jeu 2D · projet perso', year: 'En cours',
    // Couleurs relevées sur la maison du jeu : ardoises bleues, bois, torchis blond.
    brand: { logo: '/media/logos/le-hameau.webp', deep: '#080a10', tint: '#46557e', vein: '#f0c987', accent: '#d39a5c', glow: '#4f7fae', edge: '#10131c', seed: 57 },
    summary: 'Un jeu 2D sous Unity, fait pour le plaisir. J’y écris le code, mais aussi la musique et les dessins.',
    description: 'Le Hameau, c’est mon projet perso, rien que pour le plaisir. Un jeu 2D fait avec Unity, qui me fait toucher à tout : la gestion du projet, le code, la composition musicale et le dessin. Je me suis même fabriqué mes propres éditeurs de pixel art et de sprites. En ce moment, je termine le pilote. Quand il sera prêt, il passera en bêta.',
    links: [], tags: ['Unity, C#', 'Pixel art', 'Composition musicale', 'Gestion de projet'],
    caseStudy: {
      context: 'Le Hameau est un projet perso, que je mène pour le pur plaisir. C’est un jeu 2D à l’ambiance douce et un peu nostalgique, développé avec Unity.',
      role: 'Je m’occupe de tout, et c’est un peu le principe : organiser le projet, coder, composer la musique et dessiner l’univers du jeu.',
      approach: [
        'Mener le jeu comme un vrai projet : un cahier des charges, des étapes, et un pilote avant tout le reste.',
        'Coder le jeu en 2D avec Unity et C#.',
        'Dessiner les décors et les objets en pixel art, avec mes propres éditeurs de pixel art et de sprites, fabriqués pour l’occasion.',
        'Composer moi-même la musique du jeu.',
      ],
      outcome: 'Je suis en train de finaliser le pilote. Une fois terminé, je l’ouvrirai en bêta pour avoir de premiers retours. Pour le reste, je garde un peu de mystère : voici quelques indices.',
    },
    clues: [
      { src: '/media/projects/le-hameau/maison.webp', alt: 'Une maison au toit d’ardoises bleues, en pixel art', width: 458, height: 600 },
      { src: '/media/projects/le-hameau/arbre.webp', alt: 'Un arbre au feuillage touffu, en pixel art', width: 62, height: 75, pixel: true },
      { src: '/media/projects/le-hameau/branche.webp', alt: 'Une branche garnie de feuilles, en pixel art', width: 600, height: 542 },
      { src: '/media/projects/le-hameau/potion-de-vie.webp', alt: 'Une potion de vie animée, en pixel art', width: 64, height: 64, pixel: true },
    ],
  },
  {
    id: 'dessins', title: 'Dessiner pour les autres', kind: 'Dessin · archives', year: '2017 – 2022', hiddenFromHome: true,
    // Noir et blanc de l'encre, sur les ors du site.
    brand: { logo: '/media/logos/dessins.webp', deep: '#090807', tint: '#6d6558', vein: '#eee3d0', accent: '#cdbb9a', glow: '#8d8069', edge: '#13110e', seed: 67 },
    summary: 'Avant le code, il y avait l’encre. Quelques dessins sortis des tiroirs.',
    description: 'On me racontait une idée, et j’en faisais un dessin. Il fallait surtout bien écouter avant de prendre le crayon. Ça, je l’ai gardé.',
    links: [], tags: [],
    drawings: [
      { src: '/media/projects/dessins/escargot-tour.webp', alt: 'Un escargot qui porte une tour médiévale sur sa coquille, dessin à l’encre', width: 1400, height: 1257, small: true },
      { src: '/media/projects/dessins/serpe-lierre.webp', alt: 'Une serpe enlacée par une plante grimpante, dessin à l’encre', width: 1086, height: 1393, small: true, text: 'On me racontait une idée, et j’en faisais un dessin. Il fallait surtout bien écouter avant de prendre le crayon. Ça, je l’ai gardé.' },
      { src: '/media/projects/dessins/renard-endormi.webp', alt: 'Un renard endormi, roulé en boule, dessin à l’encre', width: 1400, height: 1168, small: true, text: 'Le renard, lui, a choisi la sieste.' },
      { src: '/media/projects/dessins/poisson.webp', moving: '/media/projects/dessins/poisson-anime.webp', movingSmall: '/media/projects/dessins/poisson-anime-640.webp', alt: 'Un poisson à queue fourchue, gueule ouverte, dessin à l’encre', width: 863, height: 431, text: 'Le poisson, lui, ne tient pas en place. Cliquez dessus, pour voir.' },
    ],
  },
]

export const CV = {
  experience: [
    { period: 'Depuis août 2024', title: 'Développeur logiciel et technicien support', organisation: 'ELA Software', details: [
      'Développement en C# (.NET 10) côté back et en TypeScript avec React côté front',
      'API et microservices',
      'Conception de projets et analyse des besoins',
      'Support aux utilisateurs et échanges réguliers avec les clients',
      'Suivi et amélioration du produit',
      'DevExpress, PostgreSQL',
      'TanStack Router et TanStack Query (React Query)',
      'Accompagnement des utilisateurs dans la prise en main et l’utilisation du logiciel, avec suivi des demandes dans Zendesk',
      'Mise en place de procédures et rédaction de documentation',
      'Outils IA pour le dev · Claude, Codex et modèles locaux avec Ollama',
    ] },
    { period: 'De mai à juin 2023', title: 'Stage en développement', organisation: 'Chez un développeur freelance', details: ['Création du projet professionnel BookyDou en C# avec ASP.NET', 'Base de données MySQL, hébergée chez Hostinger (mutualisé)'] },
    { period: 'De mai 2017 à 2022', title: 'Artiste tatoueur', organisation: '', details: ['Conseil et accompagnement des clients', 'Conception de projets, dessins et réalisation de tatouages'] },
    { period: 'De 2015 à 2021', title: 'Coordinateur et animateur événementiel', organisation: '', details: ['Organisation des animations et gestion des équipes'] },
  ],
  education: [
    { period: 'De novembre 2022 à juin 2023', title: 'Formation Développeur Web et Web Mobile', organisation: 'ENI École Informatique – Nantes', details: ['Titre RNCP de niveau 5 reconnu par l’État (Bac +2)'] },
    { period: 'Juillet 2021 (France), mai 2017 (Belgique)', title: 'Formation en hygiène et salubrité', organisation: 'Tatouage, piercing et maquillage permanent', details: [] },
    { period: 'De 2013 à 2016', title: 'Études Supérieures à La HEPH – Condorcet', organisation: 'St-Ghislain, Belgique · Section Arts appliqués, option Graphisme (équivalent bac +3)', details: [] },
    { period: '2011', title: 'CESS – ETH à St-Ghislain', organisation: 'Section Arts Plastiques, technique de qualification', details: [] },
  ],
}

// Accueil : un résumé de chaque chapelle, qui renvoie vers la page complète.
export const HOME = {
  about: {
    hook: ['Du dev,', 'mais pas que !'],
  },
  contact: {
    title: 'Une quête à proposer ?',
    lead: 'Un projet, une question ou juste l’envie d’échanger ? Écrivez-moi, je vous répondrai avec plaisir.',
  },
}

// Mentions légales (loi LCEN) et confidentialité. Éditeur non professionnel : seul le nom d'usage est affiché,
// l'identité complète est confiée à l'hébergeur (art. 6, III, 2 de la loi n° 2004-575 du 21 juin 2004).
export const LEGAL: { title: string, paragraphs: string[] }[] = [
  {
    title: 'Éditeur du site',
    paragraphs: [
      `Ce site est un portfolio personnel, sans activité commerciale, édité et publié par ${PROFILE.name}. Contact : ${PROFILE.email}.`,
      'L’éditeur agit à titre non professionnel : comme le permet l’article 6, III, 2 de la loi n° 2004-575 du 21 juin 2004 (LCEN), ses coordonnées personnelles ne sont pas publiées ici. Elles ont été communiquées à l’hébergeur.',
    ],
  },
  {
    title: 'Hébergeur',
    paragraphs: ['Hostinger International Ltd, 61 Lordou Vironos Street, 6023 Larnaca, Chypre. Site : www.hostinger.fr.'],
  },
  {
    title: 'Données personnelles',
    paragraphs: [
      'Le site ne collecte aucune donnée personnelle : pas de formulaire, pas de compte, pas d’outil de statistiques ni de publicité. Les polices et les images sont hébergées avec le site, rien n’est chargé depuis un service tiers.',
      'Comme tout hébergeur, Hostinger garde des journaux techniques (adresse IP, date, page demandée) pour la sécurité et le bon fonctionnement du serveur.',
      `Si vous m’écrivez, votre message reste dans ma boîte mail et sert seulement à vous répondre. Vous pouvez demander à tout moment à le consulter ou à le faire supprimer à ${PROFILE.email}, et saisir la CNIL (cnil.fr) en cas de souci.`,
    ],
  },
  {
    title: 'Cookies',
    paragraphs: ['Aucun cookie, donc aucun bandeau. Votre navigateur retient seulement que vous avez déjà vu l’intro, pour ne pas vous la remontrer à chaque visite. Cette information ne quitte pas votre appareil.'],
  },
  {
    title: 'Propriété intellectuelle',
    paragraphs: ['Les textes, dessins et visuels du site sont de Tan, sauf mention contraire. Les logos des projets appartiennent à leurs propriétaires respectifs. Pour réutiliser quelque chose, il suffit de demander.'],
  },
]
