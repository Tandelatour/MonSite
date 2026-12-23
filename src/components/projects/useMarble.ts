import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import type { Project } from '../../config/content'
import { createMarble } from '../goth/marble'
import type { MarbleMaps } from '../goth/marble'

// [1] Marbre calculé juste après l'affichage : la page apparaît tout de suite, la pierre s'y dépose ensuite.
export function useMarble(project: Project) {
  const [maps, setMaps] = useState<MarbleMaps | null>(null)
  useEffect(() => {
    let alive = true
    const handle = window.setTimeout(() => { createMarble(project.brand).then(next => { if (alive) setMaps(next) }) }, 40)
    return () => { alive = false; window.clearTimeout(handle) }
  }, [project.brand])
  return maps
}

// Variables CSS du marbre (--marble, --veins) et des couleurs du projet (--brand…).
export function marbleStyle(maps: MarbleMaps | null) {
  return (maps ? { '--marble': `url(${maps.base})`, '--veins': `url(${maps.veins})` } : {}) as CSSProperties
}

export function brandStyle(project: Project) {
  const { tint, accent, glow, deep } = project.brand
  return { '--brand': tint, '--brand-accent': accent, '--brand-glow': glow, '--brand-deep': deep } as CSSProperties
}
