import { useCallback, useEffect, useRef } from 'react'

// [1] Photo qui se pixelise : un canevas posé sur l'image la redessine en gros pixels.
// Arrivée à l'écran : elle naît en mosaïque et se résout palier par palier.
// Survol : elle se décompose en pixels puis se reforme. L'image nette reste dessous (accessibilité, sans JS).
// Tailles de pixel successives (px CSS) et durée de chaque palier : lent et solennel.
const REVEAL = { steps: [80, 64, 52, 44, 36, 30, 25, 21, 17, 14, 11, 9, 7, 5, 4, 3, 2, 1], stepMs: 150 }
const PULSE = { steps: [2, 3, 4, 6, 8, 11, 15, 20, 26, 32, 26, 20, 15, 11, 8, 6, 4, 3, 2, 1], stepMs: 110 }

type Props = { src: string, srcSet?: string, sizes?: string, alt: string, width: number, height: number, focus?: [number, number] }

export default function PixelPortrait({ src, srcSet, sizes, alt, width, height, focus = [.5, .5] }: Props) {
  const [focusX, focusY] = focus
  const imgRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const timer = useRef(0)
  const busy = useRef(false)

  // Dessine l'image en « cover » (même cadrage que object-position) avec des pixels de `size` px CSS.
  const draw = useCallback((size: number) => {
    const img = imgRef.current, canvas = canvasRef.current
    if (!img || !canvas || !img.naturalWidth) return
    canvas.style.visibility = size > 1 ? 'visible' : 'hidden'
    if (size <= 1) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = canvas.clientWidth, h = canvas.clientHeight
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
    const cols = Math.max(1, Math.ceil(w / size)), rows = Math.max(1, Math.ceil(h / size))
    const small = document.createElement('canvas')
    small.width = cols
    small.height = rows
    const scale = Math.max(cols / img.naturalWidth, rows / img.naturalHeight)
    const dw = img.naturalWidth * scale, dh = img.naturalHeight * scale
    small.getContext('2d')?.drawImage(img, (cols - dw) * focusX, (rows - dh) * focusY, dw, dh)
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.imageSmoothingEnabled = false
    ctx.drawImage(small, 0, 0, cols, rows, 0, 0, cols * size * dpr, rows * size * dpr)
  }, [focusX, focusY])

  const play = useCallback(({ steps, stepMs }: { steps: number[], stepMs: number }) => {
    window.clearTimeout(timer.current)
    busy.current = true
    let index = 0
    const next = () => {
      draw(steps[index])
      index += 1
      if (index < steps.length) timer.current = window.setTimeout(next, stepMs)
      else busy.current = false
    }
    next()
  }, [draw])

  useEffect(() => {
    const img = imgRef.current, canvas = canvasRef.current
    if (!img || !canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let observer: IntersectionObserver | undefined
    let alive = true
    img.decode().catch(() => {}).then(() => {
      if (!alive) return
      draw(REVEAL.steps[0])
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return
        observer?.disconnect()
        play(REVEAL)
      }, { rootMargin: '0px 0px -22% 0px' })
      observer.observe(canvas)
    })
    return () => { alive = false; observer?.disconnect(); window.clearTimeout(timer.current) }
  }, [draw, play])

  const onPointerEnter = () => {
    if (busy.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    play(PULSE)
  }

  return <div className="pixel-portrait" onPointerEnter={onPointerEnter}>
    <img ref={imgRef} src={src} srcSet={srcSet} sizes={sizes} alt={alt} decoding="async" width={width} height={height} />
    <canvas ref={canvasRef} aria-hidden="true" />
  </div>
}
