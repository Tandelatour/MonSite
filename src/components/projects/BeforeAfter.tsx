import { useState } from 'react'
import { smallImage } from './smallImage'
import './BeforeAfter.css'

// [1] Comparaison avant / après : l'ancienne capture à gauche, la nouvelle à droite, séparées par un filet doré.
// Le curseur natif (invisible, sur toute l'image) gère la souris, le tactile et le clavier.
export default function BeforeAfter({ label, before, after, small }: { label: string, before: string, after: string, small?: boolean }) {
  const [position, setPosition] = useState(50)

  return <figure className="compare" style={{ '--pos': `${position}%` } as React.CSSProperties}>
    <div className="compare__frame">
      <img className="compare__img" src={before} {...smallImage(before, 1440, small, '1120px')} alt={`${label}, ancienne version`} width={1440} height={900} loading="lazy" decoding="async" draggable={false} />
      <img className="compare__img compare__img--after" src={after} {...smallImage(after, 1440, small, '1120px')} alt={`${label}, nouvelle version`} width={1440} height={900} loading="lazy" decoding="async" draggable={false} />
      <span className="compare__tag compare__tag--before" aria-hidden="true">Avant</span>
      <span className="compare__tag compare__tag--after" aria-hidden="true">Après</span>
      <span className="compare__line" aria-hidden="true"><b>‹ ›</b></span>
      <input className="compare__range" type="range" min={0} max={100} step={0.5} value={position}
        onChange={event => setPosition(Number(event.target.value))} aria-label={`${label} : glisser pour comparer l’ancienne et la nouvelle version`} />
    </div>
    <figcaption>{label}</figcaption>
  </figure>
}
