import { useState } from 'react'
import type { PROJECTS } from '../../config/content'
import { Reveal } from './Reveal'

type Project = (typeof PROJECTS)[number]

const NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']

// [1] Projet raconté sur toute la largeur : visuel et récit alternent de côté d'un projet à l'autre.
export default function ProjectCard({ project, index }: { project: Project, index: number }) {
  const [slide, setSlide] = useState(0)
  const count = project.images.length

  return (
    <article className={`project ${index % 2 ? 'project--reversed' : ''}`}>
      <Reveal className="project__visual" wipe={index % 2 ? 'left' : 'right'} blur={0} distance={0} duration={1.8}>
        <figure className="project__gallery">
          <img src={project.images[slide]} alt={`${project.title} — visuel ${slide + 1} sur ${count}`} />
          {count > 1 && <>
            <button type="button" className="project__arrow project__arrow--prev" aria-label="Visuel précédent" onClick={() => setSlide((slide - 1 + count) % count)}>‹</button>
            <button type="button" className="project__arrow project__arrow--next" aria-label="Visuel suivant" onClick={() => setSlide((slide + 1) % count)}>›</button>
            <div className="project__dots">{project.images.map((image, dot) => <button type="button" key={image} aria-label={`Visuel ${dot + 1}`} aria-current={dot === slide} onClick={() => setSlide(dot)} />)}</div>
          </>}
        </figure>
      </Reveal>

      <Reveal className="project__story" delay={0.2}>
        <p className="project__meta"><span>{NUMERALS[index] ?? index + 1}</span>{project.kind} · {project.year}</p>
        <h3>{project.title}</h3>
        <p className="project__summary">{project.summary}</p>
        <p>{project.description}</p>
        <ul className="project__stack" aria-label="Stack technologique">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        {project.links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label}<b aria-hidden="true">↗</b></a>)}
      </Reveal>
    </article>
  )
}
