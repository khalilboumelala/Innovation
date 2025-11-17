import { useState, useEffect } from 'react'
import InputField from '../components/common/InputField'
import SelectField from '../components/common/SelectField'
import Alert from '../components/common/Alert'
import LineChart from '../components/common/LineChart'
import BarChart from '../components/common/BarChart'
import Heatmap from '../components/common/Heatmap'
import DonutChart from '../components/common/DonutChart'
import StatCard from '../components/common/StatCard'
import { donneesHistoriques } from '../data/mockData'
import { useSessionStorage, useAutoSave } from '../hooks/useSessionStorage'
import { SESSION_KEYS } from '../utils/sessionStorage'

const Prediction = () => {
  // Utilisation de sessionStorage pour persister les données
  const [formData, setFormData] = useSessionStorage(SESSION_KEYS.PREDICTION_FORM, {
    nombreUrgences: '',
    disponibilites: '',
    horaires: '',
    heuresMax: '',
    heuresMin: '',
    parametresMetier: '',
    ajustements: '',
  })

  const [predictions, setPredictions] = useSessionStorage(SESSION_KEYS.PREDICTION_RESULTS, null)
  const [loading, setLoading] = useState(false)
  const [userRole, setUserRole] = useSessionStorage(SESSION_KEYS.PREDICTION_USER_ROLE, 'planificateur')
  const [selectedScenario, setSelectedScenario] = useState('optimiste')
  const [error, setError] = useState(null)

  // Sauvegarde automatique des prédictions
  useAutoSave(SESSION_KEYS.PREDICTION_RESULTS, predictions)

  useEffect(() => {
    // Vérification du chargement des données
    if (!donneesHistoriques) {
      setError('Les données historiques ne sont pas disponibles')
    }
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    // La sauvegarde est automatique grâce à useSessionStorage
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    setTimeout(() => {
      const mockPrediction = {
        urgencesPredites: Math.floor(Math.random() * 20) + 10,
        confiance: Math.floor(Math.random() * 30) + 70,
        recommandations: [
          'Augmenter les effectifs de 15% pour la période prévue',
          'Prévoir des équipes de renfort pour les week-ends',
          'Planifier des formations supplémentaires pour les nouveaux équipements',
        ],
        periode: 'Février 2024',
        heuresNecessaires: Math.floor(Math.random() * 500) + 800,
        scenarios: {
          optimiste: { urgences: 12, confiance: 85 },
          realiste: { urgences: 18, confiance: 75 },
          pessimiste: { urgences: 25, confiance: 65 },
        },
      }
      setPredictions(mockPrediction)
      setLoading(false)
    }, 2000)
  }

  const handleValidate = () => {
    if (predictions) {
      alert('Prédictions validées et envoyées au module de planning')
    }
  }

  const handleModify = () => {
    setPredictions(null)
    // La suppression est automatique grâce à useSessionStorage
  }

  const mois = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc']

  const donneesAvecMois = (donneesHistoriques?.nombreUrgences || []).map((v, i) => ({
    mois: mois[i] || `Mois ${i + 1}`,
    urgences: v || 0,
    predites: (v || 0) + Math.floor(Math.random() * 5) - 2,
  }))

  // Données pour heatmap (jours de la semaine vs heures de la journée)
  const heatmapData = [
    [2, 3, 4, 5, 6, 8, 10, 12, 10, 8, 6, 5, 4, 3, 2, 1, 1, 2, 3, 4, 5, 6, 7, 8],
    [1, 2, 3, 4, 5, 7, 9, 11, 9, 7, 5, 4, 3, 2, 1, 0, 0, 1, 2, 3, 4, 5, 6, 7],
    [3, 4, 5, 6, 7, 9, 11, 13, 11, 9, 7, 6, 5, 4, 3, 2, 2, 3, 4, 5, 6, 7, 8, 9],
    [2, 3, 4, 5, 6, 8, 10, 12, 10, 8, 6, 5, 4, 3, 2, 1, 1, 2, 3, 4, 5, 6, 7, 8],
    [4, 5, 6, 7, 8, 10, 12, 14, 12, 10, 8, 7, 6, 5, 4, 3, 3, 4, 5, 6, 7, 8, 9, 10],
    [5, 6, 7, 8, 9, 11, 13, 15, 13, 11, 9, 8, 7, 6, 5, 4, 4, 5, 6, 7, 8, 9, 10, 11],
    [3, 4, 5, 6, 7, 9, 11, 13, 11, 9, 7, 6, 5, 4, 3, 2, 2, 3, 4, 5, 6, 7, 8, 9],
  ]

  const heatmapXLabels = Array.from({ length: 24 }, (_, i) => `${i}h`)
  const heatmapYLabels = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']

  // Scénarios de prédiction
  const scenariosData = [
    { nom: 'Optimiste', valeur: predictions?.scenarios?.optimiste?.urgences || 12, couleur: '#10b981' },
    { nom: 'Réaliste', valeur: predictions?.scenarios?.realiste?.urgences || 18, couleur: '#f59e0b' },
    { nom: 'Pessimiste', valeur: predictions?.scenarios?.pessimiste?.urgences || 25, couleur: '#ef4444' },
  ]

  // Affichage d'erreur si nécessaire
  if (error) {
    return (
      <div className="space-y-6 animate-fade-in p-8">
        <div className="card bg-red-50 border-2 border-red-200">
          <h3 className="text-xl font-semibold text-red-800 mb-2">Erreur de chargement</h3>
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    )
  }

  // Debug: vérifier que le composant se charge
  console.log('Prediction component loaded', { donneesHistoriques, donneesAvecMois })

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Indicateur de sauvegarde automatique */}
      <div className="bg-blue-100 border-2 border-blue-500 p-3 rounded-lg flex items-center space-x-2">
        <span className="text-blue-600">💾</span>
        <p className="text-blue-800 text-sm font-medium">Sauvegarde automatique activée - Vos données sont conservées après rafraîchissement</p>
      </div>
      
      {/* En-tête avec design premium */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-bold text-gray-800 mb-2">
            🔮 Prédiction Intelligente
          </h2>
          <p className="text-sm text-gray-500">
            Analyse prédictive basée sur l'IA pour anticiper les besoins opérationnels
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-600 font-medium">Rôle :</span>
          <select
            value={userRole}
            onChange={(e) => setUserRole(e.target.value)}
            className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white shadow-sm font-medium"
          >
            <option value="planificateur">Planificateur</option>
            <option value="admin">Administrateur</option>
            <option value="viewer">Visualiseur</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Formulaire de saisie avec design moderne */}
        <div className="card bg-gradient-to-br from-white to-blue-50/30 border-2 border-blue-100 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-1">Saisie des données</h3>
              <p className="text-sm text-gray-600">Données historiques et paramètres</p>
            </div>
            <div className="bg-blue-500 p-3 rounded-xl shadow-lg">
              <span className="text-2xl">📊</span>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label-field">Données historiques (12 derniers mois)</label>
              <div className="bg-gray-50 p-4 rounded-lg border-2 border-gray-200">
                <p className="text-sm text-gray-600 mb-2">
                  Nombre d'urgences par mois (séparés par des virgules) :
                </p>
                <textarea
                  name="nombreUrgences"
                  value={formData.nombreUrgences}
                  onChange={handleInputChange}
                  placeholder="5, 7, 8, 12, 9, 15, 18, 14, 11, 8, 6, 4"
                  className="input-field"
                  rows="2"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <InputField
                label="Disponibilités moyennes"
                name="disponibilites"
                type="number"
                value={formData.disponibilites}
                onChange={handleInputChange}
                placeholder="Ex: 40"
              />
              <InputField
                label="Horaires moyens/mois"
                name="horaires"
                type="number"
                value={formData.horaires}
                onChange={handleInputChange}
                placeholder="Ex: 680"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <InputField
                label="Heures max/agent"
                name="heuresMax"
                type="number"
                value={formData.heuresMax}
                onChange={handleInputChange}
                placeholder="Ex: 160"
                min="0"
              />
              <InputField
                label="Heures min/agent"
                name="heuresMin"
                type="number"
                value={formData.heuresMin}
                onChange={handleInputChange}
                placeholder="Ex: 120"
                min="0"
              />
            </div>

            <SelectField
              label="Paramètres métier"
              name="parametresMetier"
              value={formData.parametresMetier}
              onChange={handleInputChange}
              options={[
                { value: 'standard', label: 'Standard' },
                { value: 'pics', label: 'Période de pics' },
                { value: 'vacances', label: 'Période de vacances' },
                { value: 'evenements', label: 'Événements spéciaux' },
              ]}
            />

            <div>
              <label className="label-field">Ajustements de dernière minute</label>
              <textarea
                name="ajustements"
                value={formData.ajustements}
                onChange={handleInputChange}
                placeholder="Notes sur les ajustements particuliers..."
                className="input-field"
                rows="3"
              />
            </div>

            <div className="flex space-x-4">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <span className="animate-spin mr-2">⏳</span>
                    Analyse en cours...
                  </span>
                ) : (
                  '🔮 Lancer la prédiction'
                )}
              </button>
              {(userRole === 'planificateur' || userRole === 'admin') && (
                <button
                  type="button"
                  onClick={handleModify}
                  className="btn-secondary"
                >
                  Modifier
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Résultats de la prédiction avec design premium */}
        <div className="space-y-6">
          {predictions ? (
            <>
              <div className="card bg-gradient-to-br from-purple-50 via-blue-50 to-red-50 border-2 border-purple-200 shadow-xl">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-1">Résultats de la prédiction</h3>
                    <p className="text-sm text-gray-600">Analyse IA complétée</p>
                  </div>
                  <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-3 rounded-xl shadow-lg">
                    <span className="text-2xl">✨</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <StatCard
                    title="Urgences prédites"
                    value={predictions.urgencesPredites}
                    subtitle="interventions"
                    icon="🚨"
                    color="primary"
                  />
                  <StatCard
                    title="Confiance"
                    value={`${predictions.confiance}%`}
                    subtitle="niveau de fiabilité"
                    icon="📊"
                    color="blue"
                  />
                </div>

                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border-2 border-gray-200">
                  <p className="text-sm text-gray-600 mb-1">Période analysée</p>
                  <p className="text-2xl font-bold text-primary-600">{predictions.periode}</p>
                </div>
              </div>

              {/* Scénarios de prédiction */}
              <div className="card bg-gradient-to-br from-white to-orange-50/30 border-2 border-orange-100 shadow-xl">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Scénarios prédictifs</h3>
                <div className="space-y-3 mb-4">
                  {['optimiste', 'realiste', 'pessimiste'].map((scenario) => (
                    <button
                      key={scenario}
                      onClick={() => setSelectedScenario(scenario)}
                      className={`w-full p-4 rounded-xl border-2 transition-all duration-200 ${
                        selectedScenario === scenario
                          ? 'border-primary-500 bg-red-50 shadow-lg'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">
                            {scenario === 'optimiste' ? '✅' : scenario === 'realiste' ? '📊' : '⚠️'}
                          </span>
                          <div>
                            <div className="font-bold text-gray-800 capitalize">{scenario}</div>
                            <div className="text-sm text-gray-600">
                              {predictions.scenarios[scenario].urgences} urgences - {predictions.scenarios[scenario].confiance}% confiance
                            </div>
                          </div>
                        </div>
                        {selectedScenario === scenario && (
                          <span className="text-primary-600 font-bold">✓</span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
                <DonutChart
                  data={scenariosData}
                  dataKey="valeur"
                  nameKey="nom"
                  centerText={{ value: predictions.urgencesPredites, label: 'Moyenne' }}
                />
              </div>

              <div className="card bg-gradient-to-br from-white to-green-50/30 border-2 border-green-100 shadow-xl">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Recommandations</h3>
                <ul className="space-y-3">
                  {predictions.recommandations.map((rec, index) => (
                    <li key={index} className="flex items-start space-x-3 p-3 bg-white rounded-lg border border-gray-200">
                      <span className="text-green-600 text-xl mt-0.5">✓</span>
                      <span className="text-gray-700 flex-1">{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {(userRole === 'planificateur' || userRole === 'admin') && (
                <div className="flex space-x-4">
                  <button onClick={handleValidate} className="btn-primary flex-1">
                    ✅ Valider et envoyer au planning
                  </button>
                  <button onClick={handleModify} className="btn-secondary">
                    Modifier
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="card bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-dashed border-gray-300 shadow-lg">
              <div className="text-center py-12">
                <div className="text-6xl mb-4 animate-pulse">🔮</div>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">
                  Aucune prédiction disponible
                </h3>
                <p className="text-sm text-gray-500">
                  Remplissez le formulaire et lancez l'analyse pour obtenir des prédictions
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Graphiques de visualisation avancés */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Graphique de tendances historiques vs prédites */}
        <div className="card bg-gradient-to-br from-white to-red-50/30 border-2 border-red-100 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-1">Tendances historiques vs Prédites</h3>
              <p className="text-sm text-gray-600">Comparaison des données</p>
            </div>
            <div className="bg-red-500 p-3 rounded-xl shadow-lg">
              <span className="text-2xl">📈</span>
            </div>
          </div>
          <BarChart
            data={donneesAvecMois}
            dataKeys={[
              { name: 'urgences', label: 'Historique' },
              { name: 'predites', label: 'Prédites' },
            ]}
            colors={['#ef4444', '#f97316']}
          />
        </div>

        {/* Heatmap des urgences par jour/heure */}
        <div className="card bg-gradient-to-br from-white to-orange-50/30 border-2 border-orange-100 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-1">Heatmap des urgences</h3>
              <p className="text-sm text-gray-600">Répartition jour/heure prédite</p>
            </div>
            <div className="bg-orange-500 p-3 rounded-xl shadow-lg">
              <span className="text-2xl">🔥</span>
            </div>
          </div>
          <Heatmap
            data={heatmapData}
            xLabels={heatmapXLabels}
            yLabels={heatmapYLabels}
            colorScale={['#fee2e2', '#fca5a5', '#f87171', '#ef4444', '#dc2626']}
          />
        </div>
      </div>

      {/* Graphique en aires avec prédiction */}
      <div className="card bg-gradient-to-br from-white to-blue-50/30 border-2 border-blue-100 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-1">Évolution et projection</h3>
            <p className="text-sm text-gray-600">Historique complet avec prédictions</p>
          </div>
          <div className="bg-blue-500 p-3 rounded-xl shadow-lg">
            <span className="text-2xl">🔮</span>
          </div>
        </div>
        <LineChart
          data={donneesAvecMois}
          dataKey="urgences"
          name="Nombre d'urgences"
          color="#ef4444"
          showArea={true}
          gradientColors={['#ef4444', '#fee2e2']}
        />
      </div>
    </div>
  )
}

export default Prediction
