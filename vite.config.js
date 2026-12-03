import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import seoPrerender from './seo/prerender.js'

// https://vite.dev/config/
export default defineConfig({
  // seoPrerender : une page HTML par route, sitemap.xml et robots.txt (voir seo/prerender.js).
  plugins: [react(), seoPrerender()],
  // La scène 3D est importée à la demande : sans cette liste, Vite (en dev) ne découvre three.js
  // qu'au premier import dynamique, ré-optimise ses dépendances et fait échouer ce chargement (504).
  optimizeDeps: {
    include: [
      'three',
      'three/examples/jsm/loaders/GLTFLoader.js',
      'three/examples/jsm/libs/meshopt_decoder.module.js',
    ],
  },
})
