import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import './SwimmingDrawing.css'

// La vitesse suit le mouvement de nage : à chaque battement de queue (une boucle de l'image animée),
// le dessin avance d'une part fixe de sa longueur. Il garde donc la même allure sur téléphone et sur ordinateur.
const BEAT = 1577
const STRIDE = .55
const MARGIN = 40

// [1] Dessin qui nage quand on clique dessus : il part tout droit, sort par la droite de l'écran, puis revient par la gauche à sa place.
// Le dessin doit regarder vers la droite. Un clic pendant la nage est ignoré.
export default function SwimmingDrawing({ label, children }: { label: string, children: ReactNode }) {
  const ref = useRef<HTMLButtonElement>(null)
  const [swimming, setSwimming] = useState(false)

  const swim = async () => {
    const el = ref.current
    if (!el || swimming) return
    setSwimming(true)
    const screen = document.documentElement.clientWidth
    const { left, right, width } = el.getBoundingClientRect()
    const out = screen - left + MARGIN
    const back = -(right + MARGIN)
    const speed = width * STRIDE / BEAT
    // Un battement pour prendre son élan ou pour s'arrêter, à la moitié de la vitesse en moyenne ; vitesse constante entre les deux.
    const ramp = speed * BEAT / 2
    const time = (distance: number) => BEAT + (Math.abs(distance) - ramp) / speed
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // Animations réduites : il s'efface et réapparaît, sans traverser l'écran.
        await el.animate({ opacity: [1, 0, 1] }, { duration: 1600, easing: 'ease-in-out' }).finished
      } else {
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
      setSwimming(false)
    } catch { /* page quittée pendant la nage : l'animation est annulée, rien à remettre en place */ }
  }

  return <button ref={ref} type="button" className={`swimmer ${swimming ? 'swimmer--away' : ''}`} onClick={swim} aria-label={label}>{children}</button>
}
