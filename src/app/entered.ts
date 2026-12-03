import { createContext, useContext } from 'react'

// Vrai une fois l'intro (ArrivalGate) refermée : les animations de l'accueil peuvent alors se jouer à la vue.
export const EnteredContext = createContext(true)
export const useHasEntered = () => useContext(EnteredContext)

// Déjà venu pendant cette session (onglet) : pas d'intro ni d'animations d'arrivée.
// Lu une seule fois au chargement ; le stockage peut être bloqué, on rejoue alors tout.
const SESSION_KEY = 'tl-deja-venu'
function readSeen() {
  try { return window.sessionStorage.getItem(SESSION_KEY) === '1' } catch { return false }
}
export const SEEN_THIS_SESSION = typeof window !== 'undefined' && readSeen()
export function rememberVisit() {
  try { window.sessionStorage.setItem(SESSION_KEY, '1') } catch { /* stockage indisponible : tant pis */ }
}
