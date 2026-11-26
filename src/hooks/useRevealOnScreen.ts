import { useEffect, useRef, useState } from 'react'

// [1] Effet partagé de révélation au moment où un élément entre dans la fenêtre.
export default function useRevealOnScreen<T extends Element>(threshold = 0.2) {
  const elementRef = useRef<T>(null)
  const [isVisible, setIsVisible] = useState(false)

  // [2] L'observateur évite de déclencher une animation au chargement si la vue est encore hors écran.
  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold])

  return { elementRef, isVisible }
}
