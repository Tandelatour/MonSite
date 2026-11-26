import { useEffect, useRef } from 'react'

// [1] Fond vivant du hero : braises dorées qui montent, scintillent et dérivent lentement.
type Ember = { x: number, y: number, radius: number, speed: number, drift: number, phase: number, life: number, hue: number }

const EMBER_DENSITY = 1 / 9000 // une braise pour ~9000 px²
const MAX_EMBERS = 260

function createEmber(width: number, height: number, anywhere: boolean): Ember {
  return {
    x: Math.random() * width,
    y: anywhere ? Math.random() * height : height + 10,
    radius: 0.4 + Math.random() ** 2 * 2.2,
    speed: 0.15 + Math.random() * 0.55,
    drift: (Math.random() - 0.5) * 0.35,
    phase: Math.random() * Math.PI * 2,
    life: Math.random(),
    hue: 34 + Math.random() * 14,
  }
}

export default function EmberField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
    let embers: Ember[] = []
    let width = 0
    let height = 0
    let frame = 0
    let visible = true

    const resize = () => {
      const ratio = Math.min(devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      const count = Math.min(MAX_EMBERS, Math.round(width * height * EMBER_DENSITY))
      embers = Array.from({ length: count }, () => createEmber(width, height, true))
    }

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height)
      context.globalCompositeOperation = 'lighter'
      for (const ember of embers) {
        if (!reducedMotion) {
          ember.y -= ember.speed
          ember.x += ember.drift + Math.sin(time / 1700 + ember.phase) * 0.25
          if (ember.y < -10 || ember.x < -10 || ember.x > width + 10) Object.assign(ember, createEmber(width, height, false))
        }
        // [2] Scintillement + extinction progressive en montant, comme une braise qui refroidit.
        const flicker = 0.55 + 0.45 * Math.sin(time / 260 + ember.phase * 3)
        const fade = Math.min(1, ember.y / (height * 0.85))
        const alpha = Math.max(0, flicker * fade * (0.35 + ember.life * 0.65))
        const glow = ember.radius * 5
        const gradient = context.createRadialGradient(ember.x, ember.y, 0, ember.x, ember.y, glow)
        gradient.addColorStop(0, `hsla(${ember.hue}, 95%, 72%, ${alpha})`)
        gradient.addColorStop(0.25, `hsla(${ember.hue - 6}, 90%, 50%, ${alpha * 0.35})`)
        gradient.addColorStop(1, 'hsla(20, 80%, 30%, 0)')
        context.fillStyle = gradient
        context.fillRect(ember.x - glow, ember.y - glow, glow * 2, glow * 2)
      }
      context.globalCompositeOperation = 'source-over'
    }

    const loop = (time: number) => {
      draw(time)
      frame = requestAnimationFrame(loop)
    }
    const start = () => { if (!frame && visible && !document.hidden && !reducedMotion) frame = requestAnimationFrame(loop) }
    const stop = () => { cancelAnimationFrame(frame); frame = 0 }

    // [3] L'animation se met en pause hors écran ou onglet masqué pour épargner la batterie.
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start(); else stop() })
    const onVisibility = () => (document.hidden ? stop() : start())
    const resizeObserver = new ResizeObserver(() => { resize(); if (reducedMotion) draw(0) })

    resizeObserver.observe(canvas)
    observer.observe(canvas)
    document.addEventListener('visibilitychange', onVisibility)
    resize()
    if (reducedMotion) draw(0); else start()

    return () => {
      stop()
      observer.disconnect()
      resizeObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas className="ember-field" ref={canvasRef} aria-hidden="true" />
}
