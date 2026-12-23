import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import './SwimmingDrawing.css'

// La vitesse suit le mouvement de nage : à chaque battement de queue (une boucle de l'image animée),
// le dessin avance d'une part fixe de sa longueur. Il garde donc la même allure sur téléphone et sur ordinateur.
const BEAT = 1577
const STRIDE = .55
const MARGIN = 40

// [1] Dessin immobile qui prend vie quand on clique dessus : il s'anime, part tout droit, sort par la droite de l'écran, puis revient par la gauche à sa place et se fige.
// Le dessin doit regarder vers la droite. Un clic pendant la nage est ignoré.
export default function SwimmingDrawing({ label, moving, movingSmall, children }: { label: string, /** Image animée, montrée pendant la nage ; sa première image est le dessin immobile. */ moving: string, /** Version allégée, pour les petits écrans. */ movingSmall?: string, children: ReactNode }) {
  const ref = useRef<HTMLButtonElement>(null)
  const film = useRef<HTMLImageElement>(null)
  const clip = useRef<Blob | null>(null)
  const [swimming, setSwimming] = useState(false)

  // [2] L'image animée se charge quand le dessin approche de l'écran, pour partir sans attendre au clic.
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const controller = new AbortController()
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      observer.disconnect()
      fetch(movingSmall && window.matchMedia('(max-width: 620px)').matches ? movingSmall : moving, { signal: controller.signal })
        .then(response => response.ok ? response.blob() : null)
        .then(blob => { clip.current = blob })
        .catch(() => { /* sans l'image animée, le dessin traverse l'écran immobile */ })
    }, { rootMargin: '600px' })
    observer.observe(el)
    return () => { observer.disconnect(); controller.abort() }
  }, [moving, movingSmall])

  // Une adresse neuve à chaque départ : l'animation reprend toujours à sa première image.
  const startFilm = async () => {
    const image = film.current
    if (!image || !clip.current) return ''
    const address = URL.createObjectURL(clip.current)
    image.src = address
    await image.decode().catch(() => {})
    image.parentElement?.classList.add('swimmer--film')
    return address
  }
  const stopFilm = (address: string) => {
    film.current?.parentElement?.classList.remove('swimmer--film')
    film.current?.removeAttribute('src')
    if (address) URL.revokeObjectURL(address)
  }

  const swim = async () => {
    const el = ref.current
    if (!el || swimming) return
    setSwimming(true)
    const screen = document.documentElement.clientWidth
    const { left, right, width } = el.getBoundingClientRect()
    const out = screen - left + MARGIN
    const back = -(right + MARGIN)
    // Un battement pour prendre son élan ou pour s'arrêter, à la moitié de la vitesse en moyenne ; vitesse constante entre les deux.
    // Le trajet dure un nombre entier de battements : le dessin se fige sur l'image où il était au départ.
    const travel = out - back
    const beats = Math.max(4, Math.round(travel / (width * STRIDE)) + 1)
    const speed = travel / ((beats - 1) * BEAT)
    const ramp = speed * BEAT / 2
    const time = (distance: number) => BEAT + (Math.abs(distance) - ramp) / speed
    let address = ''
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // Animations réduites : il s'efface et réapparaît, sans traverser l'écran.
        await el.animate({ opacity: [1, 0, 1] }, { duration: 1600, easing: 'ease-in-out' }).finished
      } else {
        address = await startFilm()
        await el.animate([
          { translate: '0 0', easing: 'cubic-bezier(.33,0,.67,.33)' },
          { translate: `${ramp}px 0`, offset: BEAT / time(out) },
          { translate: `${out}px 0` },
        ], { duration: time(out), fill: 'forwards' }).finished
        const arrival = el.animate([
          { translate: `${back}px 0` },
          { translate: `${-ramp}px 0`, offset: 1 - BEAT / time(back), easing: 'cubic-bezier(.33,.67,.67,1)' },
          { translate: '0 0' },
        ], { duration: time(back) })
        el.getAnimations().forEach(animation => { if (animation !== arrival) animation.cancel() })
        await arrival.finished
      }
    } catch { /* page quittée pendant la nage : l'animation est annulée, rien à remettre en place */ }
    stopFilm(address)
    setSwimming(false)
  }

  return <button ref={ref} type="button" className={`swimmer ${swimming ? 'swimmer--away' : ''}`} onClick={swim} aria-label={label}>
    {children}
    <img ref={film} className="swimmer__film" alt="" draggable={false} />
  </button>
}
