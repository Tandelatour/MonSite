import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { pageOf, parseRoute, usePath } from './router'
import { useDocumentMeta } from './useDocumentMeta'
import { EnteredContext, INTRO_SEEN, rememberVisit } from './entered'
import { CROWN_MASK } from '../components/goth/lancet'
import { preloadSite } from '../components/goth/preload'
import ArrivalGate from '../components/intro/ArrivalGate'
import SiteFrame from '../components/frame/SiteFrame'
import Nave from '../pages/Nave'
import About from '../pages/About'
import Projects from '../pages/Projects'
import Contact from '../pages/Contact'
import ProjectPage from '../pages/ProjectPage'
import Legal from '../pages/Legal'
import TargetCursor from '../components/reactbits/TargetCursor'

// Durée de fermeture du voile (doit correspondre à la transition .veil dans SiteFrame.css).
const VEIL_MS = 640

// Intro (ArrivalGate) désactivée pendant le développement : repasser à true avant la mise en ligne.
const SHOW_ARRIVAL = true

const PAGES ={ nave: Nave, about: About, projects: Projects, contact: Contact, legal: Legal, project: ProjectPage }

// Clé de page : deux projets différents sont deux pages (le voile passe entre elles).
const pageKey = (path: string) => { const route = parseRoute(path); return pageOf(route.id) + ':' + (route.slug ?? '') }

export default function App() {
  const [hasEntered, setHasEntered] = useState(!SHOW_ARRIVAL || INTRO_SEEN)
  const path = usePath()
  // Chemin affiché : il ne change qu'une fois le voile refermé.
  const [shownPath, setShownPath] = useState(path)
  const shown = parseRoute(shownPath)
  // Adresse inconnue : l'accueil s'affiche, mais la page est marquée introuvable pour les moteurs.
  useDocumentMeta(shown, shownPath !== '' && shown.id === 'nave')
  const mainRef = useRef<HTMLElement>(null)
  const isFirstShow = useRef(true)
  const closing = path !== shownPath
  const changingPage = pageKey(path) !== pageKey(shownPath)

  useEffect(() => {
    if (!closing) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // « parcours » et « à propos » partagent la même page : on glisse sans voile.
    const timer = window.setTimeout(() => setShownPath(path), changingPage ? (reduced ? 250 : VEIL_MS) : 0)
    return () => window.clearTimeout(timer)
  }, [closing, changingPage, path])

  // Une fois la nouvelle page montée : position de lecture, puis focus pour les lecteurs d'écran.
  useLayoutEffect(() => {
    const target = shown.id === 'journey' ? document.getElementById('parcours') : null
    if (target) target.scrollIntoView({ behavior: isFirstShow.current ? 'instant' : 'smooth' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
    if (!isFirstShow.current) mainRef.current?.focus({ preventScroll: true })
    isFirstShow.current = false
  }, [shownPath])

  // Intro refermée, ou déjà vue lors d'une visite précédente : on retient la visite.
  useEffect(() => { if (hasEntered) rememberVisit() }, [hasEntered])

  // Une fois l'accueil chargé (en général pendant l'intro), on télécharge la relique 3D et les images des pages :
  // « À propos » s'affiche ensuite sans attente.
  useEffect(() => { preloadSite() }, [])

  // Le bandeau se pose sur un fond flouté dès que la page défile.
  useEffect(() => {
    const onScroll = () => document.documentElement.classList.toggle('is-scrolled', window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const Page = PAGES[pageOf(shown.id)]

  return <>
    {!hasEntered && <ArrivalGate onEnter={() => setHasEntered(true)} />}
    <a className="skip-link" href="#contenu" onClick={event => { event.preventDefault(); mainRef.current?.focus() }}>Aller au contenu</a>
    <div className="tg" style={{ '--crown': CROWN_MASK } as CSSProperties}>
      <SiteFrame route={shown.id === 'project' ? 'projects' : shown.id}>
        <main id="contenu" ref={mainRef} tabIndex={-1} className={`page page--${pageOf(shown.id)}`}>
          <EnteredContext.Provider value={hasEntered}><Page key={pageKey(shownPath)} slug={shown.slug} /></EnteredContext.Provider>
        </main>
      </SiteFrame>
    </div>
    {/* Curseur React Bits en version calme : spinDuration à 0, il ne tourne pas. */}
    <TargetCursor
      targetSelector="a, button:not(.swimmer), summary, [role='button'], .cursor-target"
      spinDuration={0}
      cursorColor="#efd28a"
      cursorColorOnTarget="#c99b42"
      blendMode="normal"
    />
    <div className={`veil ${closing && changingPage ? 'is-closed' : ''}`} aria-hidden="true" />
  </>
}
