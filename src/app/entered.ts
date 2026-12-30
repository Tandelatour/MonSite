import { createContext, useContext } from 'react'

// Vrai une fois l'intro (ArrivalGate) refermée : les animations de l'accueil peuvent alors se jouer à la vue.
export const EnteredContext = createContext(true)
export const useHasEntered = () => useContext(EnteredContext)

// Deux mémoires, lues une seule fois au chargement (le stockage peut être bloqué : on rejoue alors tout) :
// - localStorage : intro déjà passée sur cet appareil, on ne la remontre plus ;
// - sessionStorage : accueil déjà vu dans cet onglet, ses animations d'arrivée ne se rejouent pas.
const VISIT_KEY = 'tl-deja-venu'
type StorageName = 'localStorage' | 'sessionStorage'
function read(storage: StorageName) {
  try { return window[storage].getItem(VISIT_KEY) === '1' } catch { return false }
}
function write(storage: StorageName) {
  try { window[storage].setItem(VISIT_KEY, '1') } catch { /* stockage indisponible : tant pis */ }
}
export const SEEN_THIS_SESSION = typeof window !== 'undefined' && read('sessionStorage')
export const INTRO_SEEN = SEEN_THIS_SESSION || (typeof window !== 'undefined' && read('localStorage'))
export function rememberVisit() {
  write('localStorage')
  write('sessionStorage')
}
