import { NAVIGATION_ITEMS } from '../../config/site'
import useRevealOnScreen from '../../hooks/useRevealOnScreen'

// [1] Navigation de la troisième vue, révélée avec le même rythme que le panneau.
type SiteNavigationProps = {
  activePage: string
  onGoToIntro: () => void
}

export default function SiteNavigation({ activePage, onGoToIntro }: SiteNavigationProps) {
  const { elementRef, isVisible } = useRevealOnScreen<HTMLElement>()

  return (
    <nav
      ref={elementRef}
      className={`site-nav ${isVisible ? 'site-nav--visible' : ''}`}
      aria-label="Navigation principale"
    >
      <a
        className="site-nav__identity"
        href="/"
        aria-label="Tan Latour, revenir à l'introduction"
        onClick={(event) => {
          event.preventDefault()
          onGoToIntro()
        }}
      >
        <span className="site-nav__mark" aria-hidden="true">
          <img src="/favicon.svg" alt="" />
        </span>
        <span>Tan Latour</span>
      </a>

      <div className="site-nav__links">
        {NAVIGATION_ITEMS.map(link => (
          <a key={link.href} href={`/home${link.href}`} aria-current={activePage === link.href.slice(1) ? 'page' : undefined}>{link.label}</a>
        ))}
      </div>
    </nav>
  )
}
