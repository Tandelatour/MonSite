import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import './SwimmingDrawing.css'

// Durée d'une traversée complète (l'écran plus la longueur du dessin), en millisecondes : une nage tranquille, à toutes les largeurs.
const CROSSING = 9000
const MARGIN = 40

// [1] Dessin qui nage quand on clique dessus : il sort par la droite de l'écran, puis revient par la gauche à sa place.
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
    const time = (distance: number) => Math.abs(distance) / (screen + width) * CROSSING
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // Animations réduites : il s'efface et réapparaît, sans traverser l'écran.
        await el.animate({ opacity: [1, 0, 1] }, { duration: 1600, easing: 'ease-in-out' }).finished
      } else {
        // Départ en douceur, puis arrivée en douceur ; la vitesse est la même au milieu.
        await el.animate({ translate: ['0 0', `${out}px 0`] }, { duration: time(out) * 1.3, easing: 'cubic-bezier(.45,0,.8,.75)', fill: 'forwards' }).finished
        const arrival = el.animate({ translate: [`${back}px 0`, '0 0'] }, { duration: time(back) * 1.3, easing: 'cubic-bezier(.2,.25,.55,1)' })
        el.getAnimations().forEach(animation => { if (animation !== arrival) animation.cancel() })
        await arrival.finished
      }
      setSwimming(false)
    } catch { /* page quittée pendant la nage : l'animation est annulée, rien à remettre en place */ }
  }

  return <button ref={ref} type="button" className={`swimmer ${swimming ? 'swimmer--away' : ''}`} onClick={swim} aria-label={label}>
    <span className="swimmer__body">{children}</span>
  </button>
}
