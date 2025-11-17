// Utilitaires pour gérer le sessionStorage

export const saveToSession = (key, data) => {
  try {
    const serialized = JSON.stringify(data)
    sessionStorage.setItem(key, serialized)
  } catch (error) {
    console.error(`Erreur lors de la sauvegarde de ${key}:`, error)
  }
}

export const loadFromSession = (key, defaultValue = null) => {
  try {
    const item = sessionStorage.getItem(key)
    if (item === null) {
      return defaultValue
    }
    return JSON.parse(item)
  } catch (error) {
    console.error(`Erreur lors du chargement de ${key}:`, error)
    return defaultValue
  }
}

export const removeFromSession = (key) => {
  try {
    sessionStorage.removeItem(key)
  } catch (error) {
    console.error(`Erreur lors de la suppression de ${key}:`, error)
  }
}

export const clearSession = () => {
  try {
    sessionStorage.clear()
  } catch (error) {
    console.error('Erreur lors du nettoyage de la session:', error)
  }
}

// Clés de session pour chaque module
export const SESSION_KEYS = {
  PREDICTION_FORM: 'prediction_form_data',
  PREDICTION_RESULTS: 'prediction_results',
  PREDICTION_USER_ROLE: 'prediction_user_role',
  PLANNING_STANDARD: 'planning_standard_data',
  PLANNING_STANDARD_GENERATED: 'planning_standard_generated',
  PLANNING_DYNAMIQUE: 'planning_dynamique_data',
  PLANNING_DYNAMIQUE_AJUSTEMENTS: 'planning_dynamique_ajustements',
  PLANNING_DYNAMIQUE_REALTIME: 'planning_dynamique_realtime',
  DASHBOARD_FILTERS: 'dashboard_filters',
}

