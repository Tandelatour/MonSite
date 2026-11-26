import { useCallback, useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import './Intro.css'

const clamp = (value: number, min: number, max: number) => (value < min ? min : value > max ? max : value)
const smoothstep = (edge0: number, edge1: number, value: number) => {
  const progress = clamp((value - edge0) / (edge1 - edge0 || 1e-6), 0, 1)
  return progress * progress * (3 - 2 * progress)
}

type MotionSetting =
  | 'startWidth'
  | 'startHeight'
  | 'startRadius'
  | 'endRadius'
  | 'mediaZoom'
  | 'scrollDistance'
  | 'holdDistance'
  | 'smoothing'

type IntroMotionSettings = Required<Pick<IntroProps, MotionSetting>>

export type IntroProps = {
  src?: string
  alt?: string
  title?: ReactNode
  scrollHint?: string
  startWidth?: number
  startHeight?: number
  startRadius?: number
  endRadius?: number
  mediaZoom?: number
  scrollDistance?: number
  holdDistance?: number
  smoothing?: number
  onComplete?: () => void
  mediaOverlay?: ReactNode
  children?: ReactNode
  className?: string
}

// [1] Composant de la première et de la deuxième vue.
// Ses props correspondent aux réglages regroupés dans App.tsx.
export default function Intro({
  src = '',
  alt = '',
  title,
  scrollHint = '',
  startWidth = 42,
  startHeight = 58,
  startRadius = 24,
  endRadius = 0,
  mediaZoom = 1.35,
  scrollDistance = 1.2,
  holdDistance = 0.35,
  smoothing = 0.1,
  onComplete,
  mediaOverlay,
  children, className = '',
}: IntroProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const mediaRef = useRef<HTMLImageElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const hintRef = useRef<HTMLDivElement>(null)
  const completeRef = useRef(onComplete)
  const hasCompletedRef = useRef(false)
  const settingsRef = useRef<IntroMotionSettings>({
    startWidth,
    startHeight,
    startRadius,
    endRadius,
    mediaZoom,
    scrollDistance,
    holdDistance,
    smoothing,
  })

  settingsRef.current = {
    startWidth,
    startHeight,
    startRadius,
    endRadius,
    mediaZoom,
    scrollDistance,
    holdDistance,
    smoothing,
  }
  completeRef.current = onComplete

  // [2] Transformation visuelle associée à la progression de défilement.
  const applyProgress = useCallback((progress: number) => {
    const frame = frameRef.current
    const media = mediaRef.current
    if (!frame || !media) return
    const config = settingsRef.current
    const eased = smoothstep(0, 1, progress)
    const width = config.startWidth + (100 - config.startWidth) * eased
    const height = config.startHeight + (100 - config.startHeight) * eased
    const insetX = Math.max(0, (100 - width) / 2)
    const insetY = Math.max(0, (100 - height) / 2)
    const radius = config.startRadius + (config.endRadius - config.startRadius) * eased
    frame.style.clipPath = `inset(${insetY}% ${insetX}% ${insetY}% ${insetX}% round ${radius}px)`
    media.style.transform = `scale(${config.mediaZoom + (1 - config.mediaZoom) * eased})`
    if (titleRef.current) {
      const out = smoothstep(0.4, 0.88, progress)
      titleRef.current.style.opacity = `${1 - out}`
      titleRef.current.style.transform = `translate3d(0, ${-28 * out}px, 0) scale(${1 + 0.06 * out})`
    }
    if (hintRef.current) {
      const gone = smoothstep(0, 0.12, progress)
      hintRef.current.style.opacity = `${1 - gone}`
      hintRef.current.style.transform = `translate3d(0, ${8 * gone}px, 0)`
    }
    if (overlayRef.current) {
      const entered = smoothstep(0.68, 1, progress)
      overlayRef.current.style.opacity = `${entered}`
      overlayRef.current.style.transform = `translate3d(0, ${18 * (1 - entered)}px, 0)`
    }
  }, [])

  useEffect(() => {
    const root = rootRef.current
    const track = trackRef.current
    const stage = stageRef.current
    if (!root || !track || !stage) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let animationFrame = 0
    let current = 0
    let target = 0
    let stageHeight = 0
    let running = false
    const measure = () => {
      const config = settingsRef.current
      stageHeight = window.innerHeight
      if (stageHeight <= 0) return
      stage.style.height = `${stageHeight}px`
      track.style.height = `${stageHeight * (1 + Math.max(0, config.scrollDistance) + Math.max(0, config.holdDistance))}px`
      stage.style.setProperty('--se-title-size', `${clamp((root.clientWidth || stageHeight) * 0.075, 20, 84)}px`)
    }
    const readProgress = () => {
      const config = settingsRef.current
      const span = stageHeight * Math.max(0.01, config.scrollDistance)
      return clamp(-track.getBoundingClientRect().top / span, 0, 1)
    }
    const tick = () => {
      const smoothingFactor = settingsRef.current.smoothing <= 0
        ? 1
        : 1 - Math.exp(-1 / (60 * settingsRef.current.smoothing))
      current += (target - current) * smoothingFactor
      if (Math.abs(target - current) < 0.0004) {
        current = target
        running = false
      }
      applyProgress(current)
      animationFrame = running ? requestAnimationFrame(tick) : 0
    }
    const onScroll = () => {
      target = readProgress()
      // La page suivante est déjà visible sous la piste : on change de route
      // seulement lorsqu'elle occupe une partie notable de la fenêtre.
      const previewIsVisible = track.getBoundingClientRect().bottom <= window.innerHeight * 0.12
      if (previewIsVisible && !hasCompletedRef.current && completeRef.current) {
        hasCompletedRef.current = true
        completeRef.current()
        return
      }
      if (settingsRef.current.smoothing <= 0 || reducedMotion) {
        current = target
        applyProgress(current)
        return
      }

      if (!running) {
        running = true
        animationFrame = requestAnimationFrame(tick)
      }
    }
    // [3] On conserve la progression avant de modifier la hauteur de la piste.
    // Sans cela, agrandir la fenêtre recalcule une progression différente et la scène saute.
    const onResize = () => {
      const progressBeforeResize = readProgress()
      measure()
      target = progressBeforeResize
      current = progressBeforeResize
      applyProgress(current)
    }
    measure(); target = readProgress(); current = target; applyProgress(current)
    // [4] La fenêtre suffit ici : observer la piste provoquerait un nouveau calcul
    // à chaque changement de sa hauteur, donc une boucle de sauts visuels.
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      if (animationFrame) cancelAnimationFrame(animationFrame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [applyProgress])

  // [4] Rendu : le même cadre porte l'image, le voile et la deuxième vue.
  return (
    <div ref={rootRef} className={`scroll-expand ${className}`.trim()}>
      <div ref={trackRef} className="scroll-expand__track">
        <div ref={stageRef} className="scroll-expand__stage">
          <div ref={frameRef} className="scroll-expand__frame">
            <img ref={mediaRef} className="scroll-expand__media" src={src} alt={alt} draggable={false} />
            {mediaOverlay && <div className="scroll-expand__media-overlay">{mediaOverlay}</div>}
            <div className="scroll-expand__scrim" />
            {children && (
              <div ref={overlayRef} className="scroll-expand__overlay">
                {children}
              </div>
            )}
          </div>
          {title && <div ref={titleRef} className="scroll-expand__title">{title}</div>}
          {scrollHint && <div ref={hintRef} className="scroll-expand__hint">{scrollHint}</div>}
        </div>
      </div>
    </div>
  )
}
