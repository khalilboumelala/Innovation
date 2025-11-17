import { useState, useEffect } from 'react'
import StatCard from '../components/common/StatCard'
import LineChart from '../components/common/LineChart'
import BarChart from '../components/common/BarChart'
import PieChart from '../components/common/PieChart'
import DonutChart from '../components/common/DonutChart'
import DataTable from '../components/common/DataTable'
import Alert from '../components/common/Alert'
import {
  statistiquesAnnuelle,
  interventionsMensuelles,
  repartitionEffectifs,
  historiqueUrgences,
  alertesAVenir,
} from '../data/mockData'
import { useSessionStorage } from '../hooks/useSessionStorage'
import { SESSION_KEYS } from '../utils/sessionStorage'

const Dashboard = () => {
  const [stats, setStats] = useState(statistiquesAnnuelle)
  const [interventions, setInterventions] = useState(interventionsMensuelles)
  const [effectifs, setEffectifs] = useState(repartitionEffectifs)
  const [urgences, setUrgences] = useState(historiqueUrgences)
  const [alertes, setAlertes] = useState(alertesAVenir)
  
  // Filtres avec sessionStorage
  const [periodeFilter, setPeriodeFilter] = useSessionStorage(SESSION_KEYS.DASHBOARD_FILTERS + '_periode', '12mois')
  const [typeFilter, setTypeFilter] = useSessionStorage(SESSION_KEYS.DASHBOARD_FILTERS + '_type', 'tous')

  useEffect(() => {
    // Simulation de mise à jour des données en temps réel
    const interval = setInterval(() => {
      console.log('Mise à jour des données du dashboard...')
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  // Filtrer les données selon les filtres sélectionnés
  const filteredInterventions = interventions.filter((item) => {
    if (periodeFilter === '6mois') {
      return interventions.slice(-6).includes(item)
    }
    return true
  })

  const renderUrgenceRow = (urgence) => (
    <>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
        {urgence.date}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        <div className="flex items-center space-x-2">
          <span className="text-lg">
            {urgence.type === 'Incendie' ? '🔥' : 
             urgence.type === 'Secours à personne' ? '🚑' :
             urgence.type === 'Accident de la route' ? '🚗' : '⚠️'}
          </span>
          <span>{urgence.type}</span>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span
          className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
            urgence.niveau === 'Critique'
              ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-md'
              : 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-white shadow-md'
          }`}
        >
          {urgence.niveau}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        <div className="flex items-center space-x-1">
          <span>⏱️</span>
          <span className="font-medium">{urgence.duree}</span>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        <div className="flex items-center space-x-1">
          <span>👥</span>
          <span className="font-medium">{urgence.effectifs} pompiers</span>
        </div>
      </td>
    </>
  )

  // Données pour le donut chart (types d'urgences)
  const typesUrgences = [
    { nom: 'Incendie', valeur: 45, couleur: '#ef4444' },
    { nom: 'Secours', valeur: 30, couleur: '#f97316' },
    { nom: 'Accident', valeur: 20, couleur: '#3b82f6' },
    { nom: 'Autres', valeur: 5, couleur: '#f59e0b' },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* En-tête avec filtres */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-bold text-gray-800 mb-2">
            🚒 Dashboard Opérationnel
          </h2>
          <p className="text-sm text-gray-500">
            Dernière mise à jour : {new Date().toLocaleString('fr-FR')}
          </p>
        </div>
        
        {/* Filtres */}
        <div className="flex flex-wrap gap-3">
          <select
            value={periodeFilter}
            onChange={(e) => setPeriodeFilter(e.target.value)}
            className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white shadow-sm font-medium"
          >
            <option value="12mois">12 derniers mois</option>
            <option value="6mois">6 derniers mois</option>
            <option value="3mois">3 derniers mois</option>
          </select>
          
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white shadow-sm font-medium"
          >
            <option value="tous">Tous les types</option>
            <option value="urgences">Urgences uniquement</option>
            <option value="interventions">Interventions uniquement</option>
          </select>
        </div>
      </div>

      {/* Statistiques principales avec animations */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="animate-slide-in" style={{ animationDelay: '0.1s' }}>
          <StatCard
            title="Charge de travail annuelle"
            value={stats.chargeTravail.toLocaleString('fr-FR')}
            subtitle="heures"
            icon="⏱️"
            color="primary"
            trend="up"
            trendValue="+5.2%"
          />
        </div>
        <div className="animate-slide-in" style={{ animationDelay: '0.2s' }}>
          <StatCard
            title="Effectifs disponibles"
            value={stats.effectifsDisponibles}
            subtitle="pompiers"
            icon="👥"
            color="blue"
            trend="up"
            trendValue="+2"
          />
        </div>
        <div className="animate-slide-in" style={{ animationDelay: '0.3s' }}>
          <StatCard
            title="Heures effectuées"
            value={stats.heuresEffectuees.toLocaleString('fr-FR')}
            subtitle="heures"
            icon="📈"
            color="green"
            trend="up"
            trendValue="+3.8%"
          />
        </div>
        <div className="animate-slide-in" style={{ animationDelay: '0.4s' }}>
          <StatCard
            title="Urgences traitées"
            value={stats.urgencesTraitees}
            subtitle="interventions"
            icon="🚨"
            color="orange"
            trend="down"
            trendValue="-2.1%"
          />
        </div>
      </div>

      {/* Graphiques principaux */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Graphique en aires avec dégradé */}
        <div className="card bg-gradient-to-br from-white to-red-50/30 border-2 border-red-100 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-1">
                Évolution mensuelle
              </h3>
              <p className="text-sm text-gray-600">Interventions et tendances</p>
            </div>
            <div className="bg-red-500 p-3 rounded-xl shadow-lg">
              <span className="text-2xl">📊</span>
            </div>
          </div>
          <LineChart
            data={filteredInterventions}
            dataKey="interventions"
            name="Interventions"
            color="#ef4444"
            showArea={true}
            gradientColors={['#ef4444', '#fee2e2']}
          />
        </div>

        {/* Graphique en barres avec dégradés */}
        <div className="card bg-gradient-to-br from-white to-orange-50/30 border-2 border-orange-100 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-1">
                Interventions vs Urgences
              </h3>
              <p className="text-sm text-gray-600">Comparaison mensuelle</p>
            </div>
            <div className="bg-orange-500 p-3 rounded-xl shadow-lg">
              <span className="text-2xl">📊</span>
            </div>
          </div>
          <BarChart
            data={filteredInterventions}
            dataKeys={[
              { name: 'interventions', label: 'Interventions' },
              { name: 'urgences', label: 'Urgences' },
            ]}
            colors={['#ef4444', '#f97316']}
          />
        </div>
      </div>

      {/* Graphiques circulaires côte à côte */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Répartition des effectifs (Donut) */}
        <div className="card bg-gradient-to-br from-white to-blue-50/30 border-2 border-blue-100 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-1">
                Répartition des effectifs
              </h3>
              <p className="text-sm text-gray-600">Par grade et fonction</p>
            </div>
            <div className="bg-blue-500 p-3 rounded-xl shadow-lg">
              <span className="text-2xl">👥</span>
            </div>
          </div>
          <DonutChart
            data={effectifs.map(e => ({ nom: e.role, valeur: e.nombre, couleur: e.couleur }))}
            dataKey="valeur"
            nameKey="nom"
            centerText={{ value: stats.effectifsDisponibles, label: 'Total' }}
            colors={['#ef4444', '#f97316', '#3b82f6', '#f59e0b']}
          />
        </div>

        {/* Types d'urgences (Pie) */}
        <div className="card bg-gradient-to-br from-white to-red-50/30 border-2 border-red-100 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-1">
                Types d'urgences
              </h3>
              <p className="text-sm text-gray-600">Répartition par catégorie</p>
            </div>
            <div className="bg-red-500 p-3 rounded-xl shadow-lg">
              <span className="text-2xl">🚨</span>
            </div>
          </div>
          <PieChart 
            data={typesUrgences} 
            dataKey="valeur" 
            nameKey="nom"
          />
        </div>
      </div>

      {/* Historique des urgences avec design amélioré */}
      <div className="card bg-gradient-to-br from-white to-gray-50 border-2 border-gray-200 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-1">
              Historique des urgences récentes
            </h3>
            <p className="text-sm text-gray-600">Dernières interventions critiques</p>
          </div>
          <div className="bg-gradient-to-r from-red-500 to-orange-500 p-3 rounded-xl shadow-lg">
            <span className="text-2xl">📋</span>
          </div>
        </div>
        <DataTable
          headers={['Date', 'Type', 'Niveau', 'Durée', 'Effectifs']}
          data={urgences}
          renderRow={renderUrgenceRow}
        />
      </div>

      {/* Alertes à venir avec design premium */}
      <div className="card bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-1">
              Alertes à venir
            </h3>
            <p className="text-sm text-gray-600">Événements planifiés</p>
          </div>
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-3 rounded-xl shadow-lg animate-pulse-glow">
            <span className="text-2xl">🔔</span>
          </div>
        </div>
        <div className="space-y-3">
          {alertes.map((alerte) => (
            <Alert
              key={alerte.id}
              type={
                alerte.priorite === 'Haute'
                  ? 'warning'
                  : alerte.priorite === 'Moyenne'
                  ? 'info'
                  : 'success'
              }
              title={`${alerte.type} - ${alerte.date}`}
              message={alerte.description}
            />
          ))}
        </div>
      </div>

      {/* Navigation rapide avec design moderne */}
      <div className="card bg-gradient-to-r from-primary-500 via-red-500 to-orange-500 shadow-2xl border-0">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
          <h3 className="text-2xl font-bold text-white mb-4">Navigation rapide</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-6 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg border-2 border-white/30">
              🔮 Accéder à la Prédiction
            </button>
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-6 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg border-2 border-white/30">
              📅 Générer un Planning Standard
            </button>
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-6 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg border-2 border-white/30">
              ⚡ Consulter le Planning Dynamique
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
