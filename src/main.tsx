import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/fonts.css'
import './styles/site.css'
import App from './app/App'
import { startRouter } from './app/router'

// [1] Point d'entrée React : le site est monté dans l'élément #root du document.
const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Le conteneur React #root est introuvable.')
}

startRouter()

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
