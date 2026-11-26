import { useEffect } from 'react'
import type { RefObject } from 'react'

// [1] Verrouille l'expérience lorsque la dernière vue devient majoritaire à l'écran.
export default function useFinalViewLock(finalViewRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const finalView = finalViewRef.current
    if (!finalView) return

    let isLocked = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (isLocked || entry.intersectionRatio < 0.8) return

        isLocked = true
        window.scrollTo({ top: finalView.offsetTop })
        document.documentElement.style.overflow = 'hidden'
        document.body.style.overflow = 'hidden'
      },
      { threshold: 0.8 },
    )

    observer.observe(finalView)

    // [2] Le nettoyage rend le défilement normal si React démonte l'application.
    return () => {
      observer.disconnect()
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [finalViewRef])
}
