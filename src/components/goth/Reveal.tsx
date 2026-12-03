import AnimatedContent from '../reactbits/AnimatedContent'
import type { AnimatedContentProps } from '../reactbits/AnimatedContent'
import SplitText from '../reactbits/SplitText'

// [1] Réglages communs des apparitions React Bits : lentes, douces, légèrement floutées.
export function Reveal(props: AnimatedContentProps) {
  return <AnimatedContent distance={36} duration={1.4} blur={8} ease="power3.out" threshold={0.15} {...props} />
}

// [2] En-tête de chapitre : numéro romain, filet ornemental, titre révélé lettre à lettre.
// L'identifiant permet à la section de se nommer par son titre (aria-labelledby).
export function ChapterHeading({ numeral, title, id, tag = 'h2' }: { numeral: string, title: string, id?: string, tag?: 'h1' | 'h2' }) {
  return (
    <header className="chapter">
      <Reveal distance={16}>
        <p className="chapter__numeral" aria-hidden="true"><span />{numeral}<span /></p>
      </Reveal>
      <SplitText id={id} text={title} tag={tag} className="chapter__title" splitType="chars" effect="rise" mask delay={35} duration={1.1} />
    </header>
  )
}
