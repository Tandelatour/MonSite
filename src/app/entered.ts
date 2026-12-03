import { createContext, useContext } from 'react'

// Vrai une fois l'intro (ArrivalGate) refermée : les animations de l'accueil peuvent alors se jouer à la vue.
export const EnteredContext = createContext(true)
export const useHasEntered = () => useContext(EnteredContext)
