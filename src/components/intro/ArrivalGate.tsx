import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import TextType from '../reactbits/TextType'
import './ArrivalGate.css'

type ArrivalGateProps = {
  onEnter: () => void
}

// Les actes de l'arrivée, dans l'ordre : chaque acte est lancé par la fin du précédent.
const STEPS = ['loading', 'sealed', 'name', 'typing', 'done'] as const
type Step = typeof STEPS[number]

const NAME = 'Tan Latour'
// Rythme volontairement posé : un tour de cercle prend au moins ce temps, même si tout est en cache.
const MIN_LOADING_MS = 2400
const MAX_LOADING_MS = 12000
const PROGRESS_TICK_MS = 100
// Laisse la barre finir son tour (transition CSS) avant de fermer le sceau.
const PROGRESS_SETTLE_MS = 600
// Durée de la rafale au clic (doit correspondre à --glitch-burst).
const GLITCH_BURST_MS = 800
// Durée du fondu d'apparition du bouton « Entrer » (transition CSS .arrival__enter).
const ENTER_FADE_MS = 600
// Centre du sceau (croix + cercle), en proportion de sa hauteur.
const SIGIL_CENTER = .5
// Durée de chaque acte automatique (ms) ; « typing » se termine avec la frappe.
const STEP_DURATIONS: Partial<Record<Step, number>> = { sealed: 1300, name: 1100 }

// Chargement réel : polices, images déjà présentes dans la page et événement « load ».
// Chaque ressource terminée fait avancer le ratio ; une erreur compte comme terminée pour ne jamais bloquer.
function trackSiteLoading(onProgress: (ratio: number) => void): Promise<void> {
  const pageLoaded = document.readyState === 'complete'
    ? Promise.resolve()
    : new Promise<void>(resolve => window.addEventListener('load', () => resolve(), { once: true }))
  const images = Array.from(document.images).map(image => image.complete
    ? Promise.resolve()
    : new Promise<void>(resolve => {
      image.addEventListener('load', () => resolve(), { once: true })
      image.addEventListener('error', () => resolve(), { once: true })
    }))
  const tasks = [pageLoaded, document.fonts.ready, ...images]
  let settled = 0
  return Promise.all(tasks.map(task => Promise.resolve(task).catch(() => undefined).then(() => onProgress(++settled / tasks.length)))).then(() => undefined)
}

export default function ArrivalGate({ onEnter }: ArrivalGateProps) {
  const [step, setStep] = useState<Step>('loading')
  const [leaving, setLeaving] = useState(false)
  const [lift, setLift] = useState(0)
  const [progress, setProgress] = useState(0)
  const [glitching, setGlitching] = useState(false)
  const glitchTimer = useRef<number | undefined>(undefined)
  const sigilRef = useRef<HTMLSpanElement>(null)
  const stepIndex = STEPS.indexOf(step)
  const reached = (target: Step) => stepIndex >= STEPS.indexOf(target)
  const ready = step === 'done'

  // Acte 1 : le sceau est centré à l'écran pendant le chargement, puis remonte à sa place.
  // offsetTop ignore les transformations : la mesure reste juste même pendant la remontée.
  useLayoutEffect(() => {
    const measure = () => {
      const sigil = sigilRef.current
      const origin = sigil?.offsetParent
      if (!sigil || !origin) return
      const sigilCenter = origin.getBoundingClientRect().top + sigil.offsetTop + sigil.offsetHeight * SIGIL_CENTER
      setLift(window.innerHeight / 2 - sigilCenter)
    }
    measure()
    // La scène change de taille quand les polices arrivent : on recentre aussitôt.
    const observer = new ResizeObserver(measure)
    if (sigilRef.current?.parentElement) observer.observe(sigilRef.current.parentElement)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  // Barre circulaire : elle affiche le plus petit entre le chargement réel et le temps écoulé,
  // pour ne jamais courir plus vite que le rythme minimal ni annoncer un faux 100 %.
  useEffect(() => {
    let realRatio = 0
    let settleTimer: number | undefined
    const startedAt = performance.now()
    trackSiteLoading(ratio => { realRatio = ratio })

    const tick = window.setInterval(() => {
      const elapsed = performance.now() - startedAt
      const ratio = elapsed >= MAX_LOADING_MS ? 1 : Math.min(realRatio, elapsed / MIN_LOADING_MS)
      setProgress(ratio)
      if (ratio < 1) return
      window.clearInterval(tick)
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      settleTimer = window.setTimeout(() => setStep(reduced ? 'done' : 'sealed'), reduced ? 0 : PROGRESS_SETTLE_MS)
    }, PROGRESS_TICK_MS)

    return () => {
      window.clearInterval(tick)
      window.clearTimeout(settleTimer)
      window.clearTimeout(glitchTimer.current)
    }
  }, [])

  // Rafale de glitch au clic : relancée à chaque clic (le survol est géré en CSS).
  const glitch = useCallback(() => {
    if (stepIndex < STEPS.indexOf('name')) return
    window.clearTimeout(glitchTimer.current)
    setGlitching(false)
    requestAnimationFrame(() => {
      setGlitching(true)
      glitchTimer.current = window.setTimeout(() => setGlitching(false), GLITCH_BURST_MS)
    })
  }, [stepIndex])

  // Enchaînement automatique des actes 2 à 4. Le nom apparaît fixe, sans glitch.
  useEffect(() => {
    const duration = STEP_DURATIONS[step]
    if (duration === undefined) return
    const timer = window.setTimeout(() => setStep(STEPS[stepIndex + 1]), duration)
    return () => window.clearTimeout(timer)
  }, [step, stepIndex])

  // Une seule rafale de glitch juste après l'apparition du bouton « Entrer ».
  useEffect(() => {
    if (step !== 'done') return
    const timer = window.setTimeout(glitch, ENTER_FADE_MS)
    return () => window.clearTimeout(timer)
  }, [step, glitch])

  const finishTyping = useCallback(() => setStep('done'), [])

  const enter = () => {
    if (!ready || leaving) return
    setLeaving(true)
    window.setTimeout(onEnter, 650)
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter') enter()
    }
    const onWheel = () => enter()
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('wheel', onWheel, { passive: true })
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('wheel', onWheel)
    }
  }, [ready, leaving])

  const reachedClasses = STEPS.filter(reached).map(name => `at-${name}`).join(' ')

  return (
    <section className={`arrival ${reachedClasses} ${leaving ? 'is-leaving' : ''}`} aria-label="Bienvenue" aria-busy={!ready} style={{ '--lift': `${lift}px`, '--progress': progress } as CSSProperties}>
      <div className="arrival__stage">
        <span className="arrival__sigil" ref={sigilRef}>
          {/* Départ à 6 h (rotation de 90°), remplissage dans le sens horaire. */}
          <svg className="arrival__ring" viewBox="0 0 100 100" role="progressbar" aria-label="Chargement du site" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
            <circle className="arrival__track" cx="50" cy="50" r="47" />
            <circle className="arrival__bar" cx="50" cy="50" r="47" pathLength={100} transform="rotate(90 50 50)" />
          </svg>
          <img className="arrival__mark" src="/favicon.svg" alt="" aria-hidden="true" />
        </span>

        <h1 className={`arrival__name ${glitching ? 'is-glitching' : ''}`} data-text={NAME} onClick={glitch}>{NAME}</h1>

        <p className="arrival__welcome">
          {reached('typing') && <TextType text="Vous souhaite la bienvenue dans sa demeure" typingSpeed={65} cursorCharacter="_" onComplete={finishTyping} />}
        </p>

        <button className="arrival__enter" type="button" onClick={enter} disabled={!ready} aria-label="Entrer sur le portfolio">Entrer</button>
      </div>
    </section>
  )
}
