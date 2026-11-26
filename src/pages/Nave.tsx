import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { hrefOf } from '../app/router'
import { HOME, PROFILE, PROJECTS } from '../config/content'
import { CHAPELS, CODE_GLYPHS } from '../config/navigation'
import EmberField from '../components/goth/EmberField'
import { Reveal } from '../components/goth/Reveal'
import DecryptedText from '../components/reactbits/DecryptedText'
import TextType from '../components/reactbits/TextType'
import ProjectGallery from '../components/projects/ProjectGallery'
import PracticeFrieze from '../components/goth/PracticeFrieze'
import './Nave.css'

// En-tête commun des chapitres de l'accueil : numéro, titre, puis lien vers la page complète.
function BandHead({ kicker, title, id, children }: { kicker: string, title: string, id: string, children?: ReactNode }) {
  return <header className="band__head">
    <p className="nave__kicker">{kicker}</p>
    <h2 id={id}>{title}</h2>
    {children}
  </header>
}

// [1] La nef : point de départ et de retour. Elle résume chaque chapelle et y renvoie :
// I. qui (portrait et trois facettes), II. d'où (quatre jalons), III. quoi (galerie), IV. comment écrire.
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
    <div className="nave__embers" aria-hidden="true"><EmberField /></div>
    <div className="nave__vault" aria-hidden="true" />

    <header className="nave__title">
      <p className="nave__kicker">Portfolio · {PROFILE.location} · France</p>
      <h1 id="nave-title" className={`glitch ${glitching ? 'is-glitching' : ''}`} data-text={PROFILE.name}>{PROFILE.name}</h1>
      <p className="nave__motto"><DecryptedText text="Chevalier du code" animateOn="view" sequential revealDirection="center" speed={70} characters={CODE_GLYPHS} encryptedClassName="glyph--encrypted" /></p>
      <span className="nave__rule" aria-hidden="true">✦</span>
      <p className="nave__role"><TextType text="Développeur logiciel, artiste pluridisciplinaire et passionné de reconstitution." typingSpeed={38} initialDelay={900} cursorCharacter="_" /></p>
    </header>

    <nav className="nave__chapels" aria-label="Chapelles du portfolio">
      <ul>{CHAPELS.map(chapel => <li key={chapel.route}>
        <a className="chapel" href={hrefOf(chapel.route)}>
          <span className="chapel__arch lancet" aria-hidden="true"><i className="lancet__shape"><b className="chapel__glow" /></i></span>
          <span className="chapel__numeral" aria-hidden="true">{chapel.numeral}</span>
          <strong className="chapel__label">{chapel.label}</strong>
          <span className="chapel__teaser">{chapel.teaser}</span>
        </a>
      </li>)}</ul>
    </nav>
  </section>

  {/* I. À propos : le portrait dans une ogive, l'accroche et les trois facettes. */}
  <section className="band home-about" aria-labelledby="home-about-title">
    <Reveal className="home-about__portrait" distance={50} duration={1.6}>
      <figure className="portrait lancet">
        <span className="portrait__window lancet__shape"><img src="/media/portrait.jpg" alt={`Portrait de ${PROFILE.name}`} loading="lazy" decoding="async" width={1080} height={1114} /></span>      </figure>
    </Reveal>
    <div className="home-about__copy">
      <Reveal distance={24}>
        <p className="nave__kicker">I · À propos</p>
        <h2 id="home-about-title" className="home-about__hook">{HOME.about.hook[0]}<br /><em>{HOME.about.hook[1]}</em></h2>
        <p className="home-about__lead">{PROFILE.welcome[0]}</p>
      </Reveal>
      <ul className="facets">{HOME.about.facets.map((facet, index) => <li key={facet.title}>
        <Reveal distance={20} delay={.1 + index * .1}><strong>{facet.title}</strong><span>{facet.text}</span></Reveal>
      </li>)}</ul>
      <Reveal delay={.4} distance={16}><a className="relic__link" href={hrefOf('about')}>Faire connaissance<b aria-hidden="true">→</b></a></Reveal>
    </div>
  </section>

  {/* II. Parcours : quatre jalons dans l'ordre, le dernier est le poste actuel. */}
  <section className="band home-journey" aria-labelledby="home-journey-title">
    <Reveal distance={24}><BandHead kicker="II · Parcours" title={HOME.journey.title} id="home-journey-title">
      <p className="band__lead">{HOME.journey.lead}</p>
    </BandHead></Reveal>
    <ol className="milestones">{HOME.journey.milestones.map((step, index) => <li key={step.title} className={step.current ? 'is-current' : undefined}>
      <Reveal distance={20} delay={index * .12}>
        <p className="milestones__period">{step.period}{step.current && <span> · aujourd’hui</span>}</p>
        <strong>{step.title}</strong>
        <small>{step.detail}</small>
      </Reveal>
    </li>)}</ol>
    <Reveal className="band__more" delay={.3} distance={16}><a className="relic__link" href={hrefOf('journey')}>Tout le parcours<b aria-hidden="true">→</b></a></Reveal>
  </section>

  {/* III. Projets : la galerie infinie. */}
  <section className="nave-works" aria-labelledby="works-title">
    <Reveal distance={24}><BandHead kicker="III · Projets" title="Les œuvres" id="works-title">
      <p className="band__lead">{published} projets présentés{drafts > 0 && `, ${drafts} encore sur l’établi`}. Glissez la galerie, ouvrez une œuvre.</p>
      <a className="relic__link" href={hrefOf('projects')}>Tous les projets<b aria-hidden="true">→</b></a>
    </BandHead></Reveal>
    <ProjectGallery />
  </section>

  <PracticeFrieze />

  {/* IV. Contact : l'adresse directement, sans passer par la page. */}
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
    <Reveal className="band__more" delay={.3} distance={16}><a className="relic__link relic__link--quiet" href={hrefOf('contact')}>La page contact<b aria-hidden="true">→</b></a></Reveal>
  </section>
  </>
}
