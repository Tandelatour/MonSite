import { PROFILE } from '../../config/content'
import ScrollVelocity from '../reactbits/ScrollVelocity'

// Frise défilante : les pratiques en lettres gothiques, alternant plein et filet, accélérées par le défilement.
export default function PracticeFrieze() {
  return <div className="frieze">
    <ul className="sr-only">{PROFILE.practices.map(practice => <li key={practice}>{practice}</li>)}</ul>
    <div aria-hidden="true">
      <ScrollVelocity
        texts={[PROFILE.practices.slice(0, 2).join(' ✦ '), PROFILE.practices.slice(2).join(' ✦ ')]}
        velocity={38}
        numCopies={5}
        separator="✦"
        outlineAlternate
        fadeEdges
        skewWithVelocity={6}
        className="frieze__item"
        parallaxClassName="frieze__row"
        scrollerClassName="frieze__scroller"
      />
    </div>
  </div>
}
