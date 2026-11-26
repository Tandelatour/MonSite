import { hrefOf, projectHref } from '../app/router'
import { PROJECTS } from '../config/content'
import type { CaseStudy } from '../config/content'
import { Reveal } from '../components/goth/Reveal'
import ProjectSlab from '../components/projects/ProjectSlab'
import { brandStyle } from '../components/projects/useMarble'
import { ExternalLink } from './Projects'
import './ProjectPage.css'

// Sections de l'étude de cas, dans l'ordre de lecture d'un recruteur.
const SECTIONS: { key: keyof CaseStudy, title: string }[] = [
  { key: 'context', title: 'Le contexte' },
  { key: 'role', title: 'Mon rôle' },
  { key: 'approach', title: 'La démarche' },
  { key: 'challenges', title: 'Difficultés et solutions' },
  { key: 'outcome', title: 'Le résultat' },
]

// [1] Étude de cas d'un projet : en-tête (stèle + fiche), récit en sections, puis projet suivant.
// Seules les sections rédigées s'affichent ; sinon, la description sert de contexte.
export default function ProjectPage({ slug }: { slug?: string }) {
  const index = PROJECTS.findIndex(project => project.id === slug)
  const project = PROJECTS[index]

  if (!project) return <section className="case case--missing section">
    <h1>Projet introuvable</h1>
    <p>Ce projet n’existe pas ou a changé d’adresse.</p>
    <a className="relic__link" href={hrefOf('projects')}>Tous les projets<b aria-hidden="true">→</b></a>
  </section>

  const story: CaseStudy = project.caseStudy ?? (project.description ? { context: project.description } : {})
  const sections = SECTIONS.filter(({ key }) => story[key] && story[key]!.length > 0)
  const next = PROJECTS.slice(index + 1).concat(PROJECTS.slice(0, index)).find(candidate => !candidate.draft)

  return <article className="case" style={brandStyle(project)} aria-labelledby="case-title">
    <header className="case__hero section">
      <div className="case__hero-grid">
        <Reveal className="case__intro">
          <a className="case__back" href={hrefOf('projects')}><b aria-hidden="true">←</b> Tous les projets</a>
          <p className="case__kind">{project.kind}</p>
          <h1 id="case-title">{project.title}</h1>
          <p className="case__summary">{project.summary}</p>
          <dl className="case__facts">
            <div><dt>Année</dt><dd>{project.year}</dd></div>
            {project.tags.length > 0 && <div><dt>Stack</dt><dd>{project.tags.join(' · ')}</dd></div>}
            {project.links.length > 0 && <div><dt>En ligne</dt><dd>{project.links.map(link => <ExternalLink key={link.href} href={link.href}>{link.label}</ExternalLink>)}</dd></div>}
          </dl>
        </Reveal>
        <Reveal className="case__slab" distance={50} duration={1.6}><ProjectSlab project={project} linkToCase={false} /></Reveal>
      </div>
    </header>

    <div className="case__body section">
      {sections.map(({ key, title }, position) => <Reveal key={key} className="case__section">
        <h2><span aria-hidden="true">{String(position + 1).padStart(2, '0')}</span>{title}</h2>
        {Array.isArray(story[key])
          ? <ol>{(story[key] as string[]).map(step => <li key={step}>{step}</li>)}</ol>
          : <p>{story[key]}</p>}
      </Reveal>)}
      {(project.draft || !project.caseStudy) && <Reveal className="case__note">
        <p>{project.draft ? 'Ce projet est encore sur l’établi : sa présentation arrive bientôt.' : 'L’étude de cas complète est en cours de rédaction : démarche, choix techniques et captures arrivent bientôt.'}</p>
      </Reveal>}
    </div>

    {next && <nav className="case__next section" aria-label="Projet suivant" style={brandStyle(next)}>
      <p>Projet suivant</p>
      <a href={projectHref(next.id)}>{next.title}<b aria-hidden="true">→</b></a>
    </nav>}
  </article>
}
