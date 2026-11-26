import type { ReactNode } from 'react'

// [1] Grande fenêtre de cathédrale : remplissage os (masqué en ogive), halo doré et reflet de lumière lent.
// La géométrie est entièrement CSS (voir lancet.ts) : aucune boucle de mesure, aucune déformation de la pointe.
export default function GothicArch({ children, className = '' }: { children: ReactNode, className?: string }) {
  return (
    <div className={`arch lancet ${className}`.trim()}>
      <div className="arch__halo" aria-hidden="true">
        <div className="arch__fill lancet__shape"><span className="arch__light" /></div>
      </div>
      <div className="arch__content">{children}</div>
    </div>
  )
}
