import { useEffect, useState } from 'react'

// [1] Section actuellement lue : sert à marquer le lien de navigation correspondant (aria-current).
// Une section est « active » lorsqu'elle traverse une fine bande située au tiers haut de l'écran.
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const sections = ids.map(id => document.getElementById(id)).filter((node): node is HTMLElement => node !== null)
    if (!sections.length || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting)
      if (visible.length) setActive(visible[visible.length - 1].target.id)
    }, { rootMargin: '-30% 0px -65% 0px' })
    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [ids])

  return active
}
