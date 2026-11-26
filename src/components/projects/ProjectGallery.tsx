import { useEffect, useRef } from 'react'
import { projectHref } from '../../app/router'
import { PROJECTS } from '../../config/content'
import type { Project } from '../../config/content'
import Emblem from './Emblem'
import { brandStyle, marbleStyle, useMarble } from './useMarble'
import './ProjectGallery.css'

// Une série complète est répétée trois fois : on boucle sans jamais voir de bord.
const COPIES = 3
const DRIFT = .35 // px par image, défilement de repos
const EASE = .1

function Tile({ project, copy }: { project: Project, copy: number }) {
  const style = { ...brandStyle(project), ...marbleStyle(useMarble(project)) }
  const hidden = copy !== 1
  return <li className="gallery__item" aria-hidden={hidden || undefined}>
    <a className="gallery__link" href={projectHref(project.id)} tabIndex={hidden ? -1 : undefined} draggable={false}>
      <span className="gallery__frame">
        <span className="gallery__tile" style={style}>
          <Emblem project={project} />
        </span>
      </span>
      <span className="gallery__title">{project.title}</span>
      <span className="gallery__kind">{project.draft ? 'À venir' : `${project.kind} · ${project.year}`}</span>
    </a>
  </li>
}

// [1] Galerie des projets : bande horizontale infinie, en noir et blanc, qui prend couleur au survol.
// Glisser, molette horizontale, flèches ou Tab : tout fait défiler. Elle dérive doucement au repos.
export default function ProjectGallery() {
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLUListElement>(null)
  const control = useRef({ step: (_direction: number) => {} })

  useEffect(() => {
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!viewport || !track) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let setWidth = 0, offset = 0, target = 0, frame = 0
    let paused = false, visible = true, hovered = false
    let drag: { x: number, start: number, last: number, time: number, velocity: number, moved: boolean, id: number } | null = null
    let suppressClick = false

    const measure = () => { setWidth = track.scrollWidth / COPIES }
    const itemStep = () => (track.firstElementChild as HTMLElement | null)?.offsetWidth ?? 300
    const wrap = () => {
      if (!setWidth) return
      while (offset <= -setWidth) { offset += setWidth; target += setWidth }
      while (offset > 0) { offset -= setWidth; target -= setWidth }
    }
    const render = () => {
      if (!reduced && !paused && !hovered && !drag && visible) target -= DRIFT
      offset += (target - offset) * (reduced ? 1 : EASE)
      wrap()
      track.style.transform = `translate3d(${offset - setWidth}px,0,0)`
      frame = requestAnimationFrame(render)
    }

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return
      drag = { x: event.clientX, start: target, last: event.clientX, time: performance.now(), velocity: 0, moved: false, id: event.pointerId }
    }
    const onPointerMove = (event: PointerEvent) => {
      if (!drag || drag.id !== event.pointerId) return
      const distance = event.clientX - drag.x
      if (!drag.moved && Math.abs(distance) < 6) return
      if (!drag.moved) { drag.moved = true; viewport.setPointerCapture(event.pointerId); viewport.classList.add('is-dragging') }
      const now = performance.now()
      drag.velocity = (event.clientX - drag.last) / Math.max(1, now - drag.time)
      drag.last = event.clientX
      drag.time = now
      target = drag.start + distance
      offset = target
    }
    const onPointerUp = (event: PointerEvent) => {
      if (!drag || drag.id !== event.pointerId) return
      if (drag.moved) {
        suppressClick = true
        target += drag.velocity * 260 // élan
        viewport.classList.remove('is-dragging')
        if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId)
      }
      drag = null
    }
    // Un glisser ne doit pas ouvrir le projet sous le pointeur.
    const onClick = (event: MouseEvent) => {
      if (!suppressClick) return
      suppressClick = false
      event.preventDefault()
      event.stopPropagation()
    }
    // Seule la molette horizontale (pavé tactile, Maj + molette) est captée : le défilement vertical reste libre.
    const onWheel = (event: WheelEvent) => {
      const horizontal = event.shiftKey ? event.deltaY : event.deltaX
      if (Math.abs(horizontal) <= Math.abs(event.shiftKey ? 0 : event.deltaY)) return
      event.preventDefault()
      target -= horizontal
    }
    // Au clavier, le projet qui reçoit le focus est ramené au centre.
    const onFocusIn = (event: FocusEvent) => {
      paused = true
      const item = (event.target as HTMLElement).closest('.gallery__item') as HTMLElement | null
      if (!item) return
      viewport.scrollLeft = 0
      const box = item.getBoundingClientRect(), frameBox = viewport.getBoundingClientRect()
      target += (frameBox.left + frameBox.width / 2) - (box.left + box.width / 2)
    }
    const onFocusOut = (event: FocusEvent) => { if (!viewport.contains(event.relatedTarget as Node)) paused = false }
    const onEnter = () => { hovered = true }
    const onLeave = () => { hovered = false }
    control.current.step = direction => { target += direction * itemStep() }

    const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
    visibility.observe(viewport)
    const resize = new ResizeObserver(measure)
    resize.observe(track)
    measure()
    viewport.addEventListener('pointerdown', onPointerDown)
    viewport.addEventListener('pointermove', onPointerMove)
    viewport.addEventListener('pointerup', onPointerUp)
    viewport.addEventListener('pointercancel', onPointerUp)
    viewport.addEventListener('click', onClick, true)
    viewport.addEventListener('wheel', onWheel, { passive: false })
    viewport.addEventListener('focusin', onFocusIn)
    viewport.addEventListener('focusout', onFocusOut)
    viewport.addEventListener('pointerenter', onEnter)
    viewport.addEventListener('pointerleave', onLeave)
    frame = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(frame)
      visibility.disconnect()
      resize.disconnect()
      viewport.removeEventListener('pointerdown', onPointerDown)
      viewport.removeEventListener('pointermove', onPointerMove)
      viewport.removeEventListener('pointerup', onPointerUp)
      viewport.removeEventListener('pointercancel', onPointerUp)
      viewport.removeEventListener('click', onClick, true)
      viewport.removeEventListener('wheel', onWheel)
      viewport.removeEventListener('focusin', onFocusIn)
      viewport.removeEventListener('focusout', onFocusOut)
      viewport.removeEventListener('pointerenter', onEnter)
      viewport.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <div className="gallery">
    <div className="gallery__viewport" ref={viewportRef}>
      <ul className="gallery__track" ref={trackRef} aria-label="Projets">
        {Array.from({ length: COPIES }, (_, copy) => PROJECTS.map(project => <Tile key={`${copy}-${project.id}`} project={project} copy={copy} />))}
      </ul>
    </div>
    <div className="gallery__controls">
      <button type="button" onClick={() => control.current.step(1)} aria-label="Projets précédents">←</button>
      <button type="button" onClick={() => control.current.step(-1)} aria-label="Projets suivants">→</button>
    </div>
  </div>
}
