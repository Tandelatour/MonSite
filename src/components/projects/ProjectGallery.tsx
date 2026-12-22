import { useEffect, useRef, useState } from 'react'
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from 'react'
import { projectHref } from '../../app/router'
import { PROJECTS } from '../../config/content'
import type { Project } from '../../config/content'
import ScrollVelocity from '../reactbits/ScrollVelocity'
import FlipCard from '../reactbits/FlipCard'
import Emblem from './Emblem'
import './ProjectGallery.css'

// Trois séries à la suite : la bande boucle sans jamais montrer de bord.
const COPIES = 3
const HOME_PROJECTS = PROJECTS.filter(project => !project.hiddenFromHome)

// [2] Tuile : une vitre éclairée à l'or (toutes les mêmes, le logo distingue les projets), où la rosace se découpe en noir (contre-jour).
// Carte React Bits « Flip Card » : un clic la retourne. Au revers, le nom du projet, son résumé et le lien
// vers sa page ; un clic ailleurs sur le revers la remet sur sa face.
function Tile({ project }: { project: Project }) {
  const [flipped, setFlipped] = useState(false)
  return <li className="gallery__item">
    <div className="gallery__card">
      <FlipCard
        className="gallery__flip"
        asButton={false} flipped={flipped} onFlipChange={setFlipped} flipOnClick={false} draggable={false} tilt={false} glare={false}
        hoverScale={1.02} radius={0} background="transparent" color="var(--bone)" shadowOpacity={.6}
        front={<div className="gallery__face">
          <span className="gallery__light" aria-hidden="true" />
          <span className="gallery__medal" aria-hidden="true" />
          <span className="gallery__emblem"><Emblem project={project} /></span>
          <button type="button" className="gallery__turn" aria-pressed={false} onClick={() => setFlipped(true)}>
            <span className="sr-only">{project.title} : retourner la carte</span>
          </button>
        </div>}
        back={<div className="gallery__face gallery__face--back">
          <span className="gallery__medal" aria-hidden="true" />
          <button type="button" className="gallery__turn" aria-pressed onClick={() => setFlipped(false)}>
            <span className="sr-only">Revoir la face : {project.title}</span>
          </button>
          <span className="gallery__back">
            <span className="gallery__name">{project.title}</span>
            <span className="gallery__summary">{project.draft ? 'Sur l’établi : présentation en préparation.' : project.summary}</span>
            <a className="gallery__cta" href={projectHref(project.id)} draggable={false}>Voir le projet <b aria-hidden="true">→</b></a>
          </span>
        </div>}
      />
    </div>
  </li>
}

// [1] Galerie des projets : bande React Bits « ScrollVelocity », immobile. Elle ne bouge que si on la
// glisse à la souris ou au doigt (avec un élan au lâcher), ou avec les flèches ; ni dérive automatique,
// ni accélération au défilement.
export default function ProjectGallery() {
  const ref = useRef<HTMLDivElement>(null)
  const tap = useRef<{ id: number, x: number, y: number } | null>(null)
  const nudge = useRef<((distance: number) => void) | null>(null)

  // Les copies de la bande sont masquées aux lecteurs d'écran : on les retire aussi du parcours au clavier.
  // (Pas d'« inert » : il bloquerait aussi la souris, donc le retournement et le clic.)
  useEffect(() => {
    ref.current?.querySelectorAll('.gallery__copy[aria-hidden] :is(a, button)').forEach(el => el.setAttribute('tabindex', '-1'))
  }, [])

  // Pour glisser, la bande capture le pointeur : le clic natif n'atteint plus la carte. Une pression brève
  // (sans glisser) active donc à la main le bouton ou le lien qui se trouve sous le pointeur.
  const onPointerDown = (event: ReactPointerEvent) => {
    tap.current = event.button === 0 ? { id: event.pointerId, x: event.clientX, y: event.clientY } : null
  }
  const onPointerUp = (event: ReactPointerEvent) => {
    const start = tap.current
    tap.current = null
    if (!start || start.id !== event.pointerId || Math.hypot(event.clientX - start.x, event.clientY - start.y) > 6) return
    const target = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLElement>('.gallery__viewport :is(a, button)')
    if (target && ref.current?.contains(target)) target.click()
  }
  // Si un clic natif passait malgré tout, il doublerait le précédent : seuls le clavier et nos clics (detail 0) passent.
  // Les flèches, hors de la bande, gardent leur clic natif.
  const onClick = (event: ReactMouseEvent) => {
    if (event.detail > 0 && (event.target as HTMLElement).closest('.gallery__viewport :is(a, button)')) { event.preventDefault(); event.stopPropagation() }
  }

  // [3] Flèches : décalent la bande d'une carte (largeur réelle de la tuile, marges comprises).
  const step = (direction: 1 | -1) => {
    const width = ref.current?.querySelector('.gallery__item')?.getBoundingClientRect().width ?? 0
    nudge.current?.(-direction * width)
  }

  return <div className="gallery" ref={ref} onPointerDownCapture={onPointerDown} onPointerUpCapture={onPointerUp} onClickCapture={onClick}>
    <button type="button" className="gallery__arrow gallery__arrow--prev" onClick={() => step(-1)} aria-label="Projet précédent"><span aria-hidden="true">‹</span></button>
    <button type="button" className="gallery__arrow gallery__arrow--next" onClick={() => step(1)} aria-label="Projet suivant"><span aria-hidden="true">›</span></button>
    <ScrollVelocity
      nudgeRef={nudge}
      texts={[<ul className="gallery__track" aria-label="Projets">{HOME_PROJECTS.map(project => <Tile key={project.id} project={project} />)}</ul>]}
      velocity={0}
      numCopies={COPIES}
      velocityMapping={{ input: [0, 1000], output: [0, 0] }}
      draggable
      className="gallery__copy"
      parallaxClassName="gallery__viewport"
      scrollerClassName="gallery__scroller"
    />
  </div>
}
