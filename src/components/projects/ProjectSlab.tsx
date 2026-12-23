import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { projectHref } from '../../app/router'
import type { Project } from '../../config/content'
import FlipCard from '../reactbits/FlipCard'
import Emblem from './Emblem'
import { marbleStyle, useMarble } from './useMarble'
import './ProjectSlab.css'

function MarbleFace({ style, children, className }: { style: ReturnType<typeof marbleStyle>, children: ReactNode, className: string }) {
  return <div className={`slab ${className}`} style={style}>
    <div className="slab__stone">
      {/* Sans le masque des veines, le reflet couvrirait toute la pierre : il attend que le marbre soit dessiné. */}
      {'--veins' in style && <i className="slab__veins" aria-hidden="true" />}
      <div className="slab__content">{children}</div>
    </div>
  </div>
}

// [1] Stèle d'un projet : marbre épais teinté aux couleurs du logo.
// Face : le logo et le nom. Revers : le pitch, la stack et l'accès à l'étude de cas.
// La carte n'est pas un bouton (elle contient un lien) : un bouton dédié la retourne.
const SIZES = { large: [380, 520], small: [300, 410] } as const

export default function ProjectSlab({ project, size = 'large', linkToCase = true }: { project: Project, size?: keyof typeof SIZES, linkToCase?: boolean }) {
  const [width, height] = SIZES[size]
  const [flipped, setFlipped] = useState(false)
  const style = marbleStyle(useMarble(project))

  return <div className={`slab-card ${project.draft ? 'slab-card--draft' : ''}`} style={{ '--slab-w': `${width}px`, '--slab-h': `${height}px` } as CSSProperties}>
    <FlipCard
      className="project-flip"
      asButton={false}
      flipped={flipped}
      onFlipChange={setFlipped}
      flipOnClick={!project.draft}
      draggable={!project.draft}
      width={width}
      height={height}
      stiffness={420}
      damping={30}
      glareOpacity={.14}
      tiltMax={11}
      depth={26}
      edgeColor={project.brand.edge}
      background="transparent"
      color="#f1e6d4"
      front={<MarbleFace style={style} className="slab--front">
        <Emblem project={project} />
        <p className={`slab__name ${project.brand.wordmark ? 'sr-only' : ''}`}>{project.title}</p>
        <p className="slab__year">{project.draft ? 'À venir' : project.year}</p>
      </MarbleFace>}
      back={<MarbleFace style={style} className="slab--back">
        <p className="slab__label">{project.kind}</p>
        <p className="slab__summary">{project.summary}</p>
        {project.tags.length > 0 && <ul className="slab__tags" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>}
        {linkToCase && <a className="slab__cta" href={projectHref(project.id)}>Découvrir le projet <b aria-hidden="true">→</b></a>}
      </MarbleFace>}
    />
    {!project.draft && <button type="button" className="slab-card__flip" aria-pressed={flipped} onClick={() => setFlipped(!flipped)}>
      <span aria-hidden="true">↻</span> {flipped ? 'Revoir la face' : 'Retourner la stèle'}
      <span className="sr-only"> : {project.title}</span>
    </button>}
  </div>
}
