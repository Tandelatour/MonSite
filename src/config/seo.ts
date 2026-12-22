import { ARCHIVES, CV, LEGAL, PROFILE, PROJECTS } from './content'
import type { Project } from './content'

// [1] Référencement : titre, description, adresse canonique et données structurées de chaque page.
// Fichier sans dépendance au navigateur : le build s'en sert aussi pour générer une page HTML par route.
export const SITE_URL = 'https://tanlatour.fr'
export const SITE_NAME = 'Tan Latour'
export const OG_IMAGE = { url: `${SITE_URL}/media/og-image.png`, width: 1200, height: 630, alt: 'Tan Latour, développeur C# .NET et React à Nantes' }
export const GITLAB_URL = 'https://gitlab.com/Tandelatour'
export const GITHUB_URL = 'https://github.com/Tandelatour'

export type PageMeta = {
  path: string
  title: string
  description: string
  /** Adresse de référence : « parcours » renvoie vers « à propos », qui montre la même page. */
  canonical: string
  noindex?: boolean
  type: 'website' | 'profile' | 'article'
  jsonLd: object[]
}

const url = (path: string) => SITE_URL + path

// Coupe proprement une description autour de 155 caractères, à la fin d'un mot.
function clip(text: string, max = 158) {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  return clean.slice(0, clean.lastIndexOf(' ', max - 1)).replace(/[,;:.\s]+$/, '') + '…'
}

const PERSON_ID = `${SITE_URL}/#tan`
const WEBSITE_ID = `${SITE_URL}/#site`

const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: PROFILE.name,
  givenName: 'Tan',
  url: url('/'),
  image: url('/media/portrait.jpg'),
  jobTitle: 'Développeur logiciel full stack C# .NET et React',
  description: 'Développeur full stack près de Nantes : C# / .NET côté back, React et TypeScript côté front, sur un logiciel métier et sa version SaaS chez ELA Software.',
  worksFor: { '@type': 'Organization', name: 'ELA Software', url: 'https://www.elasoftware.fr/' },
  // [2] Métier et compétences dans le vocabulaire des offres d'emploi, pour les recruteurs et les moteurs de recherche.
  hasOccupation: {
    '@type': 'Occupation',
    name: 'Développeur logiciel full stack',
    occupationLocation: { '@type': 'City', name: 'Nantes' },
    skills: 'C#, .NET, ASP.NET Core, React, TypeScript, JavaScript, API REST, SQL, Git, SaaS, support technique logiciel, conception d’interfaces',
  },
  alumniOf: [
    { '@type': 'EducationalOrganization', name: 'ENI École Informatique', address: { '@type': 'PostalAddress', addressLocality: 'Nantes', addressCountry: 'FR' } },
    { '@type': 'CollegeOrUniversity', name: 'HEPH – Condorcet', address: { '@type': 'PostalAddress', addressLocality: 'Saint-Ghislain', addressCountry: 'BE' } },
  ],
  hasCredential: { '@type': 'EducationalOccupationalCredential', name: 'Titre RNCP Développeur Web et Web Mobile (niveau 5)', credentialCategory: 'Titre professionnel' },
  address: { '@type': 'PostalAddress', addressLocality: PROFILE.location, addressRegion: 'Pays de la Loire', addressCountry: 'FR' },
  knowsAbout: ['C#', '.NET', 'ASP.NET Core', 'React', 'TypeScript', 'JavaScript', 'API REST', 'Microservices', 'SaaS', 'PostgreSQL', 'MySQL', 'SQL', 'Git', 'Three.js', 'WordPress', 'IA générative', 'Support technique logiciel', 'Graphisme', 'Conception d’interfaces', 'UI / UX'],
  knowsLanguage: 'fr',
  sameAs: [GITLAB_URL, GITHUB_URL],
}

const website = { '@type': 'WebSite', '@id': WEBSITE_ID, name: SITE_NAME, url: url('/'), inLanguage: 'fr-FR', author: { '@id': PERSON_ID } }

function breadcrumb(items: { name: string, path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Accueil', path: '/' }, ...items].map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: url(item.path) })),
  }
}

function webPage(type: string, path: string, name: string, description: string, extra: object = {}) {
  return { '@type': type, '@id': url(path) + '#page', url: url(path), name, description, inLanguage: 'fr-FR', isPartOf: { '@id': WEBSITE_ID }, ...extra }
}

export const projectPath = (project: Project) => `/projets/${project.id}/`

// Pages statiques : chemin, titre (moins de 60 caractères) et description (moins de 160).
const STATIC_PAGES = {
  nave: {
    path: '/',
    title: 'Tan Latour — Développeur C# .NET et React à Nantes',
    description: 'Portfolio de Tan Latour, développeur full stack C# / .NET et React près de Nantes : logiciel métier et SaaS chez ELA Software, projets, parcours et contact.',
  },
  about: {
    path: '/a-propos/',
    title: 'À propos — Tan Latour, développeur C# .NET et React',
    description: 'Tan Latour, du graphisme et du dessin au développement C# et React : l’ENI de Nantes, ELA Software, les projets du soir et les à-côtés.',
  },
  journey: {
    path: '/parcours/',
    title: 'Parcours et CV — Tan Latour, développeur .NET et React',
    description: 'Expériences et formations de Tan Latour : développeur chez ELA Software, titre Développeur Web et Web Mobile à l’ENI de Nantes, graphisme en Belgique.',
  },
  projects: {
    path: '/projets/',
    title: 'Projets — Tan Latour, développeur C# .NET et React',
    description: 'Les projets de Tan Latour : un module SaaS chez ELA Software, ce portfolio en React et Three.js, des sites WordPress et BookyDou en ASP.NET Core.',
  },
  contact: {
    path: '/contact/',
    title: 'Contact — Tan Latour, développeur C# .NET et React',
    description: 'Un projet, une question ou juste l’envie d’échanger : écrivez à Tan Latour, développeur logiciel près de Nantes.',
  },
  legal: {
    path: '/mentions-legales/',
    title: 'Mentions légales — Tan Latour',
    description: 'Éditeur, hébergeur, données personnelles et cookies du site de Tan Latour : pas de traceur, pas de collecte.',
  },
} as const

export type StaticPageId = keyof typeof STATIC_PAGES

export function staticMeta(id: StaticPageId): PageMeta {
  const page = STATIC_PAGES[id]
  const base = { path: page.path, title: page.title, description: page.description, canonical: url(page.path) }
  switch (id) {
    case 'nave':
      return { ...base, type: 'website', jsonLd: [website, person, webPage('WebPage', '/', page.title, page.description, { about: { '@id': PERSON_ID } })] }
    case 'about':
      return { ...base, type: 'profile', jsonLd: [website, person, webPage('ProfilePage', page.path, page.title, page.description, { mainEntity: { '@id': PERSON_ID } }), breadcrumb([{ name: 'À propos', path: page.path }])] }
    case 'journey':
      // Même contenu que « à propos » : on désigne cette page comme référence.
      return { ...base, canonical: url(STATIC_PAGES.about.path), type: 'profile', jsonLd: [website, person, breadcrumb([{ name: 'Parcours', path: page.path }])] }
    case 'projects': {
      const published = PROJECTS.filter(project => !project.draft)
      const list = { '@type': 'ItemList', itemListElement: published.map((project, index) => ({ '@type': 'ListItem', position: index + 1, name: project.title, url: url(projectPath(project)) })) }
      return { ...base, type: 'website', jsonLd: [website, webPage('CollectionPage', page.path, page.title, page.description, { mainEntity: list, author: { '@id': PERSON_ID } }), breadcrumb([{ name: 'Projets', path: page.path }])] }
    }
    case 'contact':
      return { ...base, type: 'website', jsonLd: [website, person, webPage('ContactPage', page.path, page.title, page.description, { mainEntity: { '@id': PERSON_ID } }), breadcrumb([{ name: 'Contact', path: page.path }])] }
    case 'legal':
      return { ...base, type: 'website', jsonLd: [website, webPage('WebPage', page.path, page.title, page.description), breadcrumb([{ name: 'Mentions légales', path: page.path }])] }
  }
}

export function projectMeta(project: Project): PageMeta {
  const path = projectPath(project)
  const title = clip(`${project.title} — ${project.kind.split('·')[0].trim()} · Tan Latour`, 62)
  const description = project.draft
    ? `${project.title} : un projet de Tan Latour encore sur l’établi. Contenu à venir.`
    : clip(`${project.summary} ${project.description}`)
  const isCode = project.links.some(link => /gitlab|github/.test(link.href))
  const work = {
    '@type': isCode ? 'SoftwareSourceCode' : 'CreativeWork',
    '@id': url(path) + '#projet',
    name: project.title,
    description: clip(project.description || project.summary, 300),
    url: url(path),
    author: { '@id': PERSON_ID },
    inLanguage: 'fr-FR',
    ...(/^\d{4}$/.test(project.year) && { dateCreated: project.year }),
    ...(project.tags.length > 0 && { keywords: project.tags.join(', ') }),
    ...(project.brand.logo && { image: url(project.brand.logo) }),
    ...(project.links[0] && (isCode ? { codeRepository: project.links[0].href } : { sameAs: project.links.map(link => link.href) })),
  }
  return {
    path, title, description, canonical: url(path), noindex: project.draft, type: 'article',
    jsonLd: [website, person, work, webPage('WebPage', path, title, description, { mainEntity: { '@id': work['@id'] } }), breadcrumb([{ name: 'Projets', path: STATIC_PAGES.projects.path }, { name: project.title, path }])],
  }
}

export const notFoundMeta: PageMeta = {
  path: '/404.html', title: 'Page introuvable — Tan Latour', description: 'Cette page n’existe pas ou a changé d’adresse.',
  canonical: url('/'), noindex: true, type: 'website', jsonLd: [],
}

// Toutes les pages à générer au build, dans l'ordre du plan de site.
export function allPages(): PageMeta[] {
  return [
    ...(Object.keys(STATIC_PAGES) as StaticPageId[]).map(staticMeta),
    ...PROJECTS.map(projectMeta),
  ]
}

// Texte lisible sans JavaScript (robots, aperçus, lecteurs hors ligne) : React le remplace au démarrage.
const esc = (text: string) => text.replace(/[&<>"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char]!)
const p = (text: string) => `<p>${esc(text)}</p>`
const a = (href: string, text: string) => `<a href="${esc(href)}">${esc(text)}</a>`

function cvHtml() {
  const block = (title: string, items: typeof CV.experience) => `<h2>${esc(title)}</h2><ul>${items.map(item =>
    `<li><h3>${esc(item.title)}</h3><p>${esc([item.period, item.organisation].filter(Boolean).join(' · '))}</p>${item.details.length ? `<ul>${item.details.map(detail => `<li>${esc(detail)}</li>`).join('')}</ul>` : ''}</li>`).join('')}</ul>`
  return block('Expériences', CV.experience) + block('Formations', CV.education)
}

export function fallbackBody(meta: PageMeta) {
  const nav = `<nav aria-label="Navigation principale"><ul>${[['/', 'Accueil'], ['/a-propos/', 'À propos'], ['/parcours/', 'Parcours'], ['/projets/', 'Projets'], ['/contact/', 'Contact']].map(([href, label]) => `<li>${a(href, label)}</li>`).join('')}</ul></nav>`
  const projectList = PROJECTS.filter(project => !project.draft).map(project => `<li><h3>${a(projectPath(project), project.title)}</h3>${p(`${project.kind} · ${project.year}`)}${p(project.summary)}</li>`).join('')
  let main: string
  const project = PROJECTS.find(candidate => projectPath(candidate) === meta.path)
  if (project) {
    const study = project.caseStudy
    main = `<h1>${esc(project.title)}</h1>${p(`${project.kind} · ${project.year}`)}${p(project.summary)}${project.description ? p(project.description) : ''}`
      + (study?.context ? `<h2>Le contexte</h2>${p(study.context)}` : '')
      + (study?.approach ? `<h2>La démarche</h2><ul>${study.approach.map(step => `<li>${esc(step)}</li>`).join('')}</ul>` : '')
      + (study?.outcome ? `<h2>Le résultat</h2>${p(study.outcome)}` : '')
      + (project.tags.length ? `<h2>Technologies</h2><ul>${project.tags.map(tag => `<li>${esc(tag)}</li>`).join('')}</ul>` : '')
      + project.links.map(link => p(`En ligne : ${link.label}`)).join('')
      + p('') + a('/projets/', 'Tous les projets')
  } else if (meta.path === '/a-propos/' || meta.path === '/parcours/') {
    main = `<h1>À propos</h1>${PROFILE.about.map(p).join('')}<h2 id="parcours">Parcours</h2>${cvHtml()}`
  } else if (meta.path === '/projets/') {
    main = `<h1>Projets</h1>${p('Des projets perso, associatifs ou de formation. Chacun m’a appris quelque chose, c’est un peu pour ça qu’ils sont exposés ici.')}<ul>${projectList}</ul>${ARCHIVES.map(archive => `<h2>${esc(archive.title)}</h2>${p(`Archives · ${archive.year}`)}${p(archive.description)}`).join('')}`
  } else if (meta.path === '/contact/') {
    main = `<h1>Contact</h1>${p('Un projet, une question ou juste l’envie d’échanger : écrivez-moi, je réponds.')}<p><a href="mailto:${esc(PROFILE.email)}">${esc(PROFILE.email)}</a></p>`
  } else if (meta.path === '/mentions-legales/') {
    main = `<h1>Mentions légales</h1>${LEGAL.map(part => `<h2>${esc(part.title)}</h2>${part.paragraphs.map(p).join('')}`).join('')}`
  } else if (meta.noindex && meta.path === '/404.html') {
    main = `<h1>Page introuvable</h1>${p(meta.description)}${p('')}${a('/', 'Retour à l’accueil')}`
  } else {
    main = `<h1>${esc(PROFILE.name)}</h1>${p('Développeur full stack C# / .NET et React à Nantes, un œil de graphiste, reconstituteur le week-end.')}${PROFILE.welcome.map(p).join('')}<h2>Projets</h2><ul>${projectList}</ul>`
  }
  return `<div class="prerender">${nav}<main>${main}</main><footer><p>© 2026 · ${esc(PROFILE.name)} · ${a('/mentions-legales/', 'Mentions légales')}</p></footer></div>`
}
