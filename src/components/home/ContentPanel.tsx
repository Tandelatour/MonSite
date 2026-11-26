import { PAGE_CONTENT } from '../../config/site'
import type { SitePage } from '../../config/site'
import useRevealOnScreen from '../../hooks/useRevealOnScreen'

// [1] Panneau de présentation de la troisième vue.
type ContentPanelProps = {
  activePage: SitePage
}

export default function ContentPanel({ activePage }: ContentPanelProps) {
  const { elementRef, isVisible } = useRevealOnScreen<HTMLDivElement>()
  const content = PAGE_CONTENT[activePage]
  const paragraphs = content.text
    ? (Array.isArray(content.text) ? content.text : [content.text])
    : []
  const panelClassName = [
    'site-content__panel',
    activePage === 'accueil' ? 'site-content__panel--long' : '',
    isVisible ? 'site-content__panel--visible' : '',
  ].filter(Boolean).join(' ')

  if (content.blocks) {
    return (
      <div className="site-content site-content--views" ref={elementRef}>
        {content.blocks.map((block, index) => (
          <section className="site-content__view" key={block.title} aria-label={block.title}>
            <div className={`site-content__panel ${isVisible ? 'site-content__panel--visible' : ''}`}>
              <div className={`site-content__inner ${index === 0 ? '' : 'site-content__inner--text-only'}`}>
                {index === 0 && <img className="site-content__portrait" src="/media/portrait.jpg" alt="Portrait de Tan Latour" />}
                <div className="site-content__copy">
                  <h1>{index === 0 ? content.title : block.title}</h1>
                  <p>{block.text}</p>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    )
  }

  return (
    <div className="site-content" ref={elementRef}>
      <section className={panelClassName} aria-label={content.title}>
        <div className="site-content__inner">
          <img className="site-content__portrait" src="/media/portrait.jpg" alt="Portrait de Tan Latour" />
          <div className="site-content__copy">
            <h1>{content.title}</h1>
            <div className="site-content__paragraphs">
              {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
