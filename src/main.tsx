import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/site.css'
import App from './app/App'

// [1] Point d'entrée React : le site est monté dans l'élément #root du document.
const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Le conteneur React #root est introuvable.')
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
