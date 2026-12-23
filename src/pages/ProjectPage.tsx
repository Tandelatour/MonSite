import { hrefOf, projectHref } from '../app/router'
import { PROJECTS } from '../config/content'
import type { CaseStudy } from '../config/content'
import { Reveal } from '../components/goth/Reveal'
import ProjectSlab from '../components/projects/ProjectSlab'
import SwimmingDrawing from '../components/projects/SwimmingDrawing'
import BeforeAfter from '../components/projects/BeforeAfter'
import { smallImage } from '../components/projects/smallImage'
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
  const [heroDrawing, ...drawings] = project.drawings ?? []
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
        {heroDrawing
          ? <Reveal className="case__hero-drawing" distance={50} duration={1.6}><img src={heroDrawing.src} {...smallImage(heroDrawing.src, heroDrawing.width, heroDrawing.small, '680px')} fetchPriority="high" alt={heroDrawing.alt} width={heroDrawing.width} height={heroDrawing.height} decoding="async" draggable={false} /></Reveal>
          : <Reveal className="case__slab" distance={50} duration={1.6}><ProjectSlab project={project} linkToCase={false} /></Reveal>}
      </div>
    </header>

    {drawings.length > 0 && <section className="case__drawings section" aria-label="Les dessins">
      {drawings.map(drawing => {
        const image = <img src={drawing.src} {...smallImage(drawing.src, drawing.width, drawing.small, '640px')} alt={drawing.alt} width={drawing.width} height={drawing.height} loading="lazy" decoding="async" draggable={false} />
        return <figure key={drawing.src} className={`case__drawing ${drawing.moving ? 'case__drawing--swims' : ''}`}>
          <Reveal className="case__drawing-art" distance={60} duration={1.6}>
            {drawing.moving ? <SwimmingDrawing moving={drawing.moving} movingSmall={drawing.movingSmall} label={`${drawing.alt} : le faire nager`}>{image}</SwimmingDrawing> : image}
          </Reveal>
          {drawing.text && <figcaption><Reveal delay={.2} distance={24}>{drawing.text}</Reveal></figcaption>}
        </figure>
      })}
    </section>}

    {!heroDrawing && <div className="case__body section">
      {sections.map(({ key, title }, position) => <Reveal key={key} className="case__section">
        <h2><span aria-hidden="true">{String(position + 1).padStart(2, '0')}</span>{title}</h2>
        {Array.isArray(story[key])
          ? <ol>{(story[key] as string[]).map(step => <li key={step}>{step}</li>)}</ol>
          : <p>{story[key]}</p>}
      </Reveal>)}
      {((project.draft && !project.description) || (!project.draft && !project.caseStudy)) && <Reveal className="case__note">
        <p>{project.draft ? 'Ce projet est encore sur l’établi. Contenu à venir.' : 'J’écris encore l’histoire de ce projet : la démarche, les choix techniques et des captures arrivent bientôt.'}</p>
      </Reveal>}
    </div>}

    {project.beforeAfter && project.beforeAfter.length > 0 && <section className="case__compare section" aria-labelledby="case-compare-title">
      <Reveal className="case__compare-head">
        <p>Glisser pour comparer</p>
        <h2 id="case-compare-title">Avant, après</h2>
      </Reveal>
      {project.beforeAfter.map(shot => <Reveal key={shot.label}><BeforeAfter {...shot} /></Reveal>)}
    </section>}

    {project.clues && project.clues.length > 0 && <section className="case__clues section" aria-labelledby="case-clues-title">
      <Reveal className="case__compare-head">
        <p>Avant la bêta</p>
        <h2 id="case-clues-title">Quelques indices</h2>
      </Reveal>
      <ul className="case__clue-list">
        {project.clues.map((clue, position) => <li key={clue.src}>
          <Reveal className={`case__clue ${clue.pixel ? 'case__clue--pixel' : ''}`} delay={position * .1} distance={30}>
            <img src={clue.src} alt={clue.alt} width={clue.width} height={clue.height} loading="lazy" decoding="async" draggable={false} />
          </Reveal>
        </li>)}
      </ul>
    </section>}

    {next &&<nav className="case__next section" aria-label="Projet suivant" style={brandStyle(next)}>
      <p>Projet suivant</p>
      <a href={projectHref(next.id)}>{next.title}<b aria-hidden="true">→</b></a>
    </nav>}
  </article>
}
