import { useEffect } from 'react'
import { PROJECTS } from '../config/content'
import { notFoundMeta, projectMeta, staticMeta } from '../config/seo'
import type { PageMeta } from '../config/seo'
import type { Route } from './router'

export function metaOf(route: Route): PageMeta {
  if (route.id !== 'project') return staticMeta(route.id)
  const project = PROJECTS.find(candidate => candidate.id === route.slug)
  return project ? projectMeta(project) : notFoundMeta
}

function setMeta(selector: string, attribute: 'content' | 'href', value: string) {
  document.head.querySelector(selector)?.setAttribute(attribute, value)
}

// [1] En navigation interne, l'onglet, la description et l'adresse canonique suivent la page affichée
// (le HTML généré au build porte déjà les bonnes valeurs au premier chargement).
export function useDocumentMeta({ id, slug }: Route, isUnknownPath: boolean) {
  useEffect(() => {
    const meta = isUnknownPath ? notFoundMeta : metaOf({ id, slug })
    document.title = meta.title
    setMeta('meta[name="description"]', 'content', meta.description)
    setMeta('meta[name="robots"]', 'content', meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large')
    setMeta('link[rel="canonical"]', 'href', meta.canonical)
    setMeta('meta[property="og:url"]', 'content', meta.canonical)
    setMeta('meta[property="og:title"]', 'content', meta.title)
    setMeta('meta[property="og:description"]', 'content', meta.description)
    setMeta('meta[property="og:type"]', 'content', meta.type)
    setMeta('meta[name="twitter:title"]', 'content', meta.title)
    setMeta('meta[name="twitter:description"]', 'content', meta.description)
    const script = document.getElementById('ld-json')
    if (script) script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': meta.jsonLd })
  }, [id, slug, isUnknownPath])
}
