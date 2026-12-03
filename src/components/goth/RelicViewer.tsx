import { Suspense, lazy } from 'react'
import type { RefObject } from 'react'

/**
 * Pose imposée de l'extérieur (séquence pilotée par le défilement).
 * rotX / rotY en radians ; scale multiplie la taille de base ;
 * offsetX / offsetY en fractions de la demi-largeur / demi-hauteur visibles (−1 = bord gauche / bas).
 * breathe (facultatif, 0 → 1) ajoute une lente respiration de quelques degrés.
 */
export type RelicPose = { rotX: number, rotY: number, scale: number, offsetX: number, offsetY: number, breathe?: number }

export type RelicViewerProps = {
  /** Quand elle est fournie, la relique suit cette pose et ne réagit plus à la souris. */
  pose?: RefObject<RelicPose>
  /** Libellé accessible du canvas. */
  label?: string
  className?: string
}

// La scène Three.js vit dans son propre fichier, chargé à la demande (et préchargé pendant l'intro).
const RelicScene = lazy(() => import('./RelicScene'))

// En attendant, le même conteneur vide occupe la place : la mise en page ne bouge pas.
export default function RelicViewer(props: RelicViewerProps) {
  const className = props.className ?? 'relic-viewer__canvas'
  return <Suspense fallback={<div className={className} />}><RelicScene {...props} className={className} /></Suspense>
}
