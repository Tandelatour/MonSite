import type { ReactNode } from 'react'
import { projectHref } from '../app/router'
import { PROJECTS, WORK } from '../config/content'
import type { Project } from '../config/content'
import { NUMERALS } from '../config/navigation'
import { ChapterHeading, Reveal } from '../components/goth/Reveal'
import ProjectSlab from '../components/projects/ProjectSlab'
import { brandStyle } from '../components/projects/useMarble'
import './Projects.css'

// Lien externe : la mention « nouvel onglet » n'est lue que par les lecteurs d'écran.
export function ExternalLink({ href, children, className }: { href: string, children: ReactNode, className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noreferrer">{children}<span className="sr-only"> (nouvel onglet)</span><b aria-hidden="true">↗</b></a>
}

// [1] Un projet : la stèle d'un côté, le récit court et les accès de l'autre, en alternance.
// Le lien vers l'étude de cas n'apparaît qu'une fois celle-ci rédigée : avant, la page n'apprendrait rien de plus.
function ProjectRow({ project, index }: { project: Project, index: number }) {
  const titleId = `project-${project.id}`
  return <article className={`slab-row ${index % 2 ? 'slab-row--reversed' : ''}`} style={brandStyle(project)} aria-labelledby={titleId}>
    <Reveal className="slab-card-reveal" distance={50} duration={1.6}><ProjectSlab project={project} linkToCase={Boolean(project.caseStudy)} /></Reveal>
    <Reveal className="slab-row__story" delay={.15} distance={30}>
      <p className="slab-row__meta">{NUMERALS[index]} — {project.kind} · {project.year}</p>
      <h3 id={titleId}>{project.title}</h3>
      <p className="slab-row__summary">{project.summary}</p>
      <p>{project.description}</p>
      <div className="slab-row__actions">
        {project.caseStudy && <a className="relic__link" href={projectHref(project.id)}>Lire l’étude de cas<b aria-hidden="true">→</b></a>}
        {project.links.map(link => <ExternalLink key={link.href} className="relic__link relic__link--quiet" href={link.href}>{/gitlab|github/.test(link.href) ? 'Voir le code' : 'Voir le site'}</ExternalLink>)}
      </div>
    </Reveal>
  </article>
}

// [2] Mon boulot : le travail chez ELA Software, à part des projets perso. Des plaques simples, sans stèle de marbre.
function WorkSection() {
  return <section className="work-pro" aria-labelledby="mon-boulot-title">
    <Reveal><h2 id="mon-boulot-title" className="work-pro__title">Mon boulot</h2></Reveal>
    <Reveal delay={.1}><p className="work-pro__intro">{WORK.intro}</p></Reveal>
    <div className="work-pro__list">
      {WORK.items.map((item, index) => <Reveal key={item.id} className="work-pro__item" delay={.15 + index * .1} distance={30}>
        <article aria-labelledby={`work-${item.id}`}>
          <div className="work-pro__logo"><img src={item.logo} alt="" loading="lazy" decoding="async" /></div>
          <p className="slab-row__meta">{item.kind}</p>
          <h3 id={`work-${item.id}`}>{item.title}</h3>
          <p className="slab-row__summary">{item.summary}</p>
          <p className="work-pro__text">{item.description}</p>
          <ExternalLink className="relic__link" href={item.link.href}>Voir le site</ExternalLink>
        </article>
      </Reveal>)}
    </div>
    <Reveal delay={.1}><p className="work-pro__intro work-pro__outro">{WORK.outro}</p></Reveal>
  </section>
}

export default function Projects() {
  const published = PROJECTS.filter(project => !project.draft)
  const drafts = PROJECTS.filter(project => project.draft)
  return <section className="work section" aria-labelledby="projets-title">
    <ChapterHeading numeral="III" title="Projets" id="projets-title" tag="h1" />
    <Reveal className="section-intro"><p>Des projets perso, associatifs ou de formation. Chacun m’a appris quelque chose, c’est un peu pour ça qu’ils sont exposés ici.</p></Reveal>
    <WorkSection />
    <h2 className="work-pro__title work-pro__title--perso">Projets perso</h2>
    <div className="slab-list">
      {published.map((project, index) => <ProjectRow key={project.id} project={project} index={index} />)}
      {drafts.length > 0 && <section className="slab-drafts" aria-label="Projets à venir">
        <p className="slab-drafts__title">Sur l’établi</p>
        {drafts.map(project => <Reveal key={project.id} distance={40} style={brandStyle(project)}><ProjectSlab project={project} size="small" /><p className="sr-only">{project.title} : contenu à venir.</p></Reveal>)}
      </section>}
    </div>
  </section>
}
