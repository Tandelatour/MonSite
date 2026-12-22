import type { ReactNode } from 'react'
import { projectHref } from '../app/router'
import { ARCHIVES, PROJECTS } from '../config/content'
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
        {project.links.map(link => <ExternalLink key={link.href} className="relic__link relic__link--quiet" href={link.href}>{link.cta ?? (/gitlab|github/.test(link.href) ? 'Voir le code' : 'Voir le site')}</ExternalLink>)}
      </div>
    </Reveal>
  </article>
}

export default function Projects() {
  const published = PROJECTS.filter(project => !project.draft)
  const drafts = PROJECTS.filter(project => project.draft)
  return <section className="work section" aria-labelledby="projets-title">
    <ChapterHeading numeral="III" title="Projets" id="projets-title" tag="h1" />
    <Reveal className="section-intro"><p>Mon boulot, et des projets perso, associatifs ou de formation. Chacun m’a appris quelque chose, c’est un peu pour ça qu’ils sont exposés ici.</p></Reveal>
    <div className="slab-list">
      {published.map((project, index) => <ProjectRow key={project.id} project={project} index={index} />)}
      {drafts.length > 0 && <section className="slab-drafts" aria-label="Projets à venir">
        <p className="slab-drafts__title">Sur l’établi</p>
        {drafts.map(project => <Reveal key={project.id} distance={40} style={brandStyle(project)}><ProjectSlab project={project} size="small" /><p className="sr-only">{project.title} : contenu à venir.</p></Reveal>)}
      </section>}
    </div>
    {ARCHIVES.map(archive => <section key={archive.id} className="archive" aria-labelledby={`archive-${archive.id}`}>
      <Reveal className="archive__head">
        <p className="archive__label">Archives · {archive.year}</p>
        <h2 id={`archive-${archive.id}`}>{archive.title}</h2>
        <p>{archive.description}</p>
      </Reveal>
      <ul className="archive__list">
        {archive.images.map((image, position) => <li key={image.src}>
          <Reveal className="archive__plate" delay={position * .1} distance={30}>
            <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" draggable={false} />
          </Reveal>
        </li>)}
      </ul>
    </section>)}
  </section>
}
