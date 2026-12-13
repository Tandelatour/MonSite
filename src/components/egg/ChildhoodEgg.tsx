import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import './ChildhoodEgg.css'

// Easter egg d'À propos : survoler (ou toucher, sur mobile) « premier ordi »
// fait glisser depuis le bord de l'écran une photo d'album de 1997.
export default function ChildhoodEgg({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    window.addEventListener('scroll', close, { passive: true })
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('scroll', close) }
  }, [open])

  const hover = window.matchMedia?.('(hover: hover)').matches

  return <>
    <button type="button" className="egg-childhood__trigger" aria-expanded={open}
      onClick={() => setOpen(v => !v)}
      onMouseEnter={hover ? () => setOpen(true) : undefined}
      onMouseLeave={hover ? () => setOpen(false) : undefined}>{children}</button>
    {createPortal(
      <figure className={`egg-childhood ${open ? 'is-open' : ''}`} aria-hidden={!open} onClick={() => setOpen(false)}>
        <img src="/media/debuts-ordinateur-1997.webp" alt="Tan à 4 ans, la main sur la souris de l’ordinateur de son grand-père" width={742} height={498} loading="lazy" decoding="async" />
        <figcaption>Avant le mien, il y avait celui de mon grand-père. 4 ans, 1997.</figcaption>
      </figure>,
      document.body,
    )}
  </>
}
