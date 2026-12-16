import { LEGAL } from '../config/content'
import { ChapterHeading, Reveal } from '../components/goth/Reveal'

// [1] Mentions légales et confidentialité : page sobre, du texte lisible avant tout.
export default function Legal() {
  return <section className="legal section" aria-labelledby="legal-title">
    <ChapterHeading numeral="†" title="Mentions légales" id="legal-title" tag="h1" />
    <div className="legal__body">
      {LEGAL.map(part => <Reveal key={part.title} distance={16}>
        <h2>{part.title}</h2>
        {part.paragraphs.map(text => <p key={text}>{text}</p>)}
      </Reveal>)}
    </div>
  </section>
}
