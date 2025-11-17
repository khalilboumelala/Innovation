import { useState, useEffect } from 'react'
import { saveToSession, loadFromSession } from '../utils/sessionStorage'

/**
 * Hook personnalisé pour gérer le sessionStorage avec React
 * @param {string} key - Clé de session
 * @param {*} initialValue - Valeur initiale si aucune donnée n'est trouvée
 * @returns {[*, Function]} - [valeur, setValue]
 */
export const useSessionStorage = (key, initialValue) => {
  // État initial : charger depuis sessionStorage ou utiliser la valeur initiale
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = loadFromSession(key)
      return item !== null ? item : initialValue
    } catch (error) {
      console.error(`Erreur lors du chargement de ${key}:`, error)
      return initialValue
    }
  })

  // Fonction pour mettre à jour la valeur et sauvegarder dans sessionStorage
  const setValue = (value) => {
    try {
      // Permettre à value d'être une fonction pour avoir la même API que useState
      const valueToStore = value instanceof Function ? value(storedValue) : value
      
      // Sauvegarder l'état
      setStoredValue(valueToStore)
      
      // Sauvegarder dans sessionStorage
      saveToSession(key, valueToStore)
    } catch (error) {
      console.error(`Erreur lors de la sauvegarde de ${key}:`, error)
    }
  }

  return [storedValue, setValue]
}

/**
 * Hook pour sauvegarder automatiquement un état dans sessionStorage
 * @param {string} key - Clé de session
 * @param {*} value - Valeur à sauvegarder
 */
export const useAutoSave = (key, value) => {
  useEffect(() => {
    if (value !== null && value !== undefined) {
      saveToSession(key, value)
    }
  }, [key, value])
}

