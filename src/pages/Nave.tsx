import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { hrefOf } from '../app/router'
import { HOME, PROFILE, PROJECTS } from '../config/content'
import { CODE_GLYPHS } from '../config/navigation'
import { Reveal } from '../components/goth/Reveal'
import DecryptedText from '../components/reactbits/DecryptedText'
import TextType from '../components/reactbits/TextType'
import ProjectGallery from '../components/projects/ProjectGallery'
import PortraitPlate from '../components/home/PortraitPlate'
import './Nave.css'

// En-tête commun des chapitres de l'accueil : numéro, titre, puis lien vers la page complète.
function BandHead({ kicker, title, id, children }: { kicker: string, title: string, id: string, children?: ReactNode }) {
  return <header className="band__head">
    <p className="nave__kicker">{kicker}</p>
    <h2 id={id}>{title}</h2>
    {children}
  </header>
}

// [1] La nef : point de départ et de retour. Elle va à l'essentiel et renvoie aux chapelles :
// I. qui (portrait et trois facettes), III. quoi (galerie), IV. comment écrire. Le parcours reste sur sa page.
// Rafales de glitch spontanées sur le nom, comme sur l'intro : une à l'arrivée, puis de loin en loin.
const GLITCH_BURST_MS = 800
function useGlitchBursts() {
  const [glitching, setGlitching] = useState(false)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer: number
    const schedule = (delay: number) => {
      timer = window.setTimeout(() => {
        setGlitching(true)
        timer = window.setTimeout(() => { setGlitching(false); schedule(5000 + Math.random() * 6000) }, GLITCH_BURST_MS)
      }, delay)
    }
    schedule(1400)
    return () => window.clearTimeout(timer)
  }, [])
  return glitching
}

export default function Nave() {
  const glitching = useGlitchBursts()
  const published = PROJECTS.filter(project => !project.draft).length
  const drafts = PROJECTS.length - published

  return <>
  <section className="nave" aria-labelledby="nave-title">

    <header className="nave__title">
      <p className="nave__kicker">Portfolio · {PROFILE.location} · France</p>
      <h1 id="nave-title" className={`glitch ${glitching ? 'is-glitching' : ''}`} data-text={PROFILE.name}>{PROFILE.name}</h1>
      <p className="nave__motto"><DecryptedText text="Chevalier du code" animateOn="view" sequential revealDirection="center" speed={70} characters={CODE_GLYPHS} encryptedClassName="glyph--encrypted" /></p>
      <span className="nave__rule" aria-hidden="true">✦</span>
      <p className="nave__role"><TextType text="Développeur logiciel, un œil de graphiste, reconstituteur le week-end." typingSpeed={38} initialDelay={900} cursorCharacter="_" /></p>
    </header>
  </section>

  {/* I. À propos : la grande planche portrait, l'accroche qui déborde dessus, trois facettes numérotées. */}
  <section className="band home-about" aria-labelledby="home-about-title">
    <div className="home-about__portrait"><PortraitPlate /></div>
    <div className="home-about__copy">
      <Reveal distance={24}>
        <p className="nave__kicker">I · À propos</p>
        <h2 id="home-about-title" className="home-about__hook">{HOME.about.hook[0]}<br /><em>{HOME.about.hook[1]}</em></h2>
        <p className="home-about__lead">{PROFILE.welcome[0]}</p>
      </Reveal>
      <ol className="facets">{HOME.about.facets.map((facet, index) => <li key={facet.title}>
        <Reveal distance={20} delay={.1 + index * .1} className="facets__row">
          <span className="facets__num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <strong>{facet.title}</strong>
          <span className="facets__text">{facet.text}</span>
        </Reveal>
      </li>)}</ol>
      <Reveal delay={.4} distance={16}><a className="relic__link" href={hrefOf('about')}>Faire connaissance<b aria-hidden="true">→</b></a></Reveal>
    </div>
  </section>

  {/* III. Projets : la galerie infinie. */}
  <section className="nave-works" aria-labelledby="works-title">
    <Reveal distance={24}><BandHead kicker="III · Projets" title="La collection" id="works-title">
      <p className="band__lead">{published} projets présentés{drafts > 0 && `, ${drafts} encore sur l’établi`}. Glissez la galerie, ouvrez une pièce.</p>
      <a className="relic__link" href={hrefOf('projects')}>Tous les projets<b aria-hidden="true">→</b></a>
    </BandHead></Reveal>
    <ProjectGallery />
  </section>

  {/* IV. Contact : l'adresse directement (la page Contact n'en dit pas plus pour l'instant). */}
  <section className="band home-contact" aria-labelledby="home-contact-title">
    <div className="home-contact__glow" aria-hidden="true" />
    <Reveal distance={24}><BandHead kicker="IV · Contact" title={HOME.contact.title} id="home-contact-title">
      <p className="band__lead">{HOME.contact.lead}</p>
    </BandHead></Reveal>
    <Reveal delay={.15}>
      <a className="contact__mail" href={'mailto:' + PROFILE.email}>
        <DecryptedText text={PROFILE.email} animateOn="inViewHover" sequential speed={35} characters={CODE_GLYPHS} encryptedClassName="glyph--encrypted" />
        <b aria-hidden="true">↗</b>
      </a>
    </Reveal>
  </section>
  </>
}
