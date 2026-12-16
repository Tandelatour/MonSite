import { PROFILE } from '../config/content'
import { CODE_GLYPHS } from '../config/navigation'
import { ChapterHeading, Reveal } from '../components/goth/Reveal'
import DecryptedText from '../components/reactbits/DecryptedText'

// [1] Contact. Étape 5 du plan : mise en scène selon la piste choisie (sceau, autel ou colophon).
export default function Contact() {
  return <section className="contact section" aria-labelledby="contact-title">
    <div className="contact__glow" aria-hidden="true" />
    <div className="contact__content">
      <ChapterHeading numeral="IV" title="Contact" id="contact-title" tag="h1" />
      <Reveal delay={.1}>
        <a className="contact__mail" href={'mailto:' + PROFILE.email}>
          <DecryptedText text={PROFILE.email} animateOn="inViewHover" sequential speed={35} characters={CODE_GLYPHS} encryptedClassName="glyph--encrypted" />
          <b aria-hidden="true">↗</b>
        </a>
      </Reveal>
      <Reveal delay={.2}>
        <a className="contact__link" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer me">LinkedIn <b aria-hidden="true">↗</b></a>
      </Reveal>
    </div>
  </section>
}
