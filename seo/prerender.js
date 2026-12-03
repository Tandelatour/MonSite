import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { SITE_URL, allPages, fallbackBody, notFoundMeta } from '../src/config/seo.ts'

// [1] Après le build : une page HTML par route (balises propres + texte lisible sans JS),
// puis 404.html, sitemap.xml et robots.txt. L'hébergeur sert ces fichiers sans réécriture d'URL.
const escAttr = text => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function setTag(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`Balise SEO introuvable dans index.html : ${pattern}`)
  return html.replace(pattern, (_, before, after) => before + escAttr(value) + after)
}

function renderPage(template, meta) {
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${escAttr(meta.title)}</title>`)
  const tags = [
    [/(<meta name="description" content=")[^"]*(")/, meta.description],
    [/(<meta name="robots" content=")[^"]*(")/, meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'],
    [/(<link rel="canonical" href=")[^"]*(")/, meta.canonical],
    [/(<meta property="og:type" content=")[^"]*(")/, meta.type],
    [/(<meta property="og:url" content=")[^"]*(")/, meta.canonical],
    [/(<meta property="og:title" content=")[^"]*(")/, meta.title],
    [/(<meta property="og:description" content=")[^"]*(")/, meta.description],
    [/(<meta name="twitter:title" content=")[^"]*(")/, meta.title],
    [/(<meta name="twitter:description" content=")[^"]*(")/, meta.description],
  ]
  for (const [pattern, value] of tags) html = setTag(html, pattern, value)
  const graph = JSON.stringify({ '@context': 'https://schema.org', '@graph': meta.jsonLd }).replace(/</g, '\\u003c')
  html = html.replace(/(<script type="application\/ld\+json" id="ld-json">)[^<]*(<\/script>)/, `$1${graph}$2`)
  return html.replace('<div id="root"></div>', `<div id="root">${fallbackBody(meta)}</div>`)
}

export default function seoPrerender() {
  let outDir = 'dist'
  return {
    name: 'seo-prerender',
    apply: 'build',
    configResolved(config) { outDir = config.build.outDir },
    async closeBundle() {
      const template = await readFile(join(outDir, 'index.html'), 'utf8')
      const pages = allPages()
      for (const meta of pages) {
        const file = join(outDir, meta.path, 'index.html')
        await mkdir(dirname(file), { recursive: true })
        await writeFile(file, renderPage(template, meta))
      }
      await writeFile(join(outDir, '404.html'), renderPage(template, notFoundMeta))

      const today = new Date().toISOString().slice(0, 10)
      const indexed = pages.filter(meta => !meta.noindex && meta.canonical === SITE_URL + meta.path)
      const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + indexed.map(meta => `  <url><loc>${meta.canonical}</loc><lastmod>${today}</lastmod><priority>${meta.path === '/' ? '1.0' : meta.path.split('/').length > 3 ? '0.6' : '0.8'}</priority></url>`).join('\n')
        + '\n</urlset>\n'
      await writeFile(join(outDir, 'sitemap.xml'), sitemap)
      await writeFile(join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
    },
  }
}
