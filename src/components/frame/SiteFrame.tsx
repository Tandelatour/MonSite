import { useLayoutEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { hrefOf } from '../../app/router'
import type { RouteId } from '../../app/router'
import { CHAPELS, CODE_GLYPHS } from '../../config/navigation'
import { PROFILE } from '../../config/content'
import DecryptedText from '../reactbits/DecryptedText'
import GradualBlur from '../reactbits/GradualBlur'
import './SiteFrame.css'

function ChapelLink({ chapel, current }: { chapel: typeof CHAPELS[number], current: RouteId }) {
  return <li>
    <a href={hrefOf(chapel.route)} aria-current={current === chapel.route ? 'page' : undefined}>
      <small aria-hidden="true">{chapel.numeral}</small>
      <DecryptedText text={chapel.label} animateOn="hover" speed={40} maxIterations={8} characters={CODE_GLYPHS} encryptedClassName="glyph--encrypted" />
    </a>
  </li>
}

// [1] Cadre commun à toutes les pages : arches en coin, navigation symétrique autour du sceau.
// Le sceau central ramène toujours à la nef.
export default function SiteFrame({ route, children }: { route: RouteId, children: ReactNode }) {
  const left = CHAPELS.slice(0, 2)
  const right = CHAPELS.slice(2)
  const barRef = useRef<HTMLElement>(null)
  // Hauteur réelle du bandeau : la bande de flou se colle juste dessous (au-dessus sur téléphone).
  useLayoutEffect(() => {
    const bar = barRef.current!
    const root = document.documentElement
    const observer = new ResizeObserver(() => root.style.setProperty('--bar-h', `${bar.offsetHeight}px`))
    observer.observe(bar)
    return () => { observer.disconnect(); root.style.removeProperty('--bar-h') }
  }, [])
  return <>
    {/* Pas d'arches d'angle sur À propos / Parcours : la séquence du buste occupe tout l'écran. */}
    {route !== 'about' && route !== 'journey' && <div className="frame__arches" aria-hidden="true"><i /><i /></div>}
    {/* Le texte se floute et s'assombrit avant de passer sous le bandeau. Hors du header :
        son backdrop-filter empêcherait le flou d'atteindre la page. */}
    <GradualBlur className="frame__blur frame__blur--top" target="page" position="top" height="4rem" strength={1.2} tint="#080604cc" autoHide zIndex={44} style={{ top: 'var(--bar-h, 0px)' }} />
    <GradualBlur className="frame__blur frame__blur--bottom" target="page" position="bottom" height="4rem" strength={1.2} tint="#080604cc" autoHide zIndex={44} style={{ bottom: 'var(--bar-h, 0px)' }} />
    <header className="frame__bar" ref={barRef}>
      <nav aria-label="Navigation principale">
        <ul className="frame__side">{left.map(chapel => <ChapelLink key={chapel.route} chapel={chapel} current={route} />)}</ul>
        <a className="frame__seal" href={hrefOf('nave')} aria-current={route === 'nave' ? 'page' : undefined} aria-label="Retour à la nef (accueil)">
          <img src="/favicon.svg" alt="" width="123" height="265" />
        </a>
        <ul className="frame__side">{right.map(chapel => <ChapelLink key={chapel.route} chapel={chapel} current={route} />)}</ul>
      </nav>
    </header>
    {children}
    <footer className="frame__footer"><img src="/favicon.svg" alt="" width="123" height="265" /><p>© 2026 · {PROFILE.name} · <a href={hrefOf('legal')} aria-current={route === 'legal' ? 'page' : undefined}>Mentions légales</a></p></footer>
  </>
}
