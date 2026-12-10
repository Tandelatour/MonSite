import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { PROFILE } from '../../config/content'
import PixelPortrait from './PixelPortrait'
import './PortraitPlate.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

// Contour du cadre gothique (rectangle 400×500 aux coins creusés), identique au masque
// public/media/masque-rectangle-gothique.svg : sert au filet doré qui épouse la photo.
const FRAME_PATH = 'M44 0 H356 C356 24 376 44 400 44 V456 C376 456 356 476 356 500 H44 C44 476 24 456 0 456 V44 C24 44 44 24 44 0Z'
function FrameLine({ className }: { className: string }) {
  return <svg className={className} viewBox="0 0 400 500" preserveAspectRatio="none" aria-hidden="true">
    <path d={FRAME_PATH} vectorEffect="non-scaling-stroke" />
  </svg>
}

// Cadrage du visage dans la planche (comme object-position), partagé par l'image et sa mosaïque.
const PORTRAIT_FOCUS: [number, number] = [.46, .32]

// [1] Portrait de l'accueil : une grande planche rectangulaire, façon tirage de galerie.
// La photo naît en mosaïque et se résout à l'arrivée, se pixelise au survol (PixelPortrait),
// et glisse lentement dans son cadre au défilement.
export default function PortraitPlate() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const reveal = { trigger: root.current, start: 'top 78%', once: true }
    gsap.fromTo('.plate__frame', { opacity: 0, x: -18, y: -18 }, { opacity: 1, x: 0, y: 0, duration: 1.4, delay: .7, ease: 'power3.out', scrollTrigger: reveal })
    gsap.fromTo('.plate__mark, .plate__side, .plate__caption > *', { opacity: 0 }, { opacity: 1, duration: 1, delay: 1.1, stagger: .06, ease: 'power2.out', scrollTrigger: reveal })
    gsap.fromTo('.pixel-portrait', { yPercent: -6, scale: 1.16 }, { yPercent: 6, scale: 1.06, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
  }, { scope: root })

  return <figure ref={root} className="plate">
    <FrameLine className="plate__frame" />
    <div className="plate__window">
      <div className="plate__cut">
        {/* WebP en deux tailles : le téléphone charge la petite (40 Ko au lieu de 160 Ko pour le JPEG). */}
        <PixelPortrait src="/media/portrait.webp" srcSet="/media/portrait-640.webp 640w, /media/portrait.webp 960w" sizes="(max-width: 620px) 100vw, 640px" alt={`Portrait de ${PROFILE.name}`} width={960} height={990} focus={PORTRAIT_FOCUS} />
        <span className="plate__tone" aria-hidden="true" />
        <FrameLine className="plate__edge" />
      </div>
    </div>
    {['tl', 'tr', 'bl', 'br'].map(corner => <span key={corner} className={`plate__mark plate__mark--${corner}`} aria-hidden="true" />)}
    <span className="plate__side" aria-hidden="true">{PROFILE.name} — {PROFILE.location} — MMXXVI</span>
    <figcaption className="plate__caption">
      <span>Fig. I</span>
      <span>Développeur · Graphisme · Reconstitution</span>
      <span aria-hidden="true">47.21° N · 1.55° O</span>
    </figcaption>
  </figure>
}
