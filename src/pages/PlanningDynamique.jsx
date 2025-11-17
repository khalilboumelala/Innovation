import { useState, useEffect } from 'react'
import Alert from '../components/common/Alert'
import DataTable from '../components/common/DataTable'
import Timeline from '../components/common/Timeline'
import CalendarView from '../components/common/CalendarView'
import LineChart from '../components/common/LineChart'
import DonutChart from '../components/common/DonutChart'
import StatCard from '../components/common/StatCard'
import { ajustementsDynamiques, planningStandard } from '../data/mockData'
import { formatDate } from '../utils/dateUtils'
import { useSessionStorage, useAutoSave } from '../hooks/useSessionStorage'
import { SESSION_KEYS } from '../utils/sessionStorage'

const PlanningDynamique = () => {
  // Utilisation de sessionStorage pour persister les données
  const [planning, setPlanning] = useSessionStorage(SESSION_KEYS.PLANNING_DYNAMIQUE, planningStandard)
  const [ajustements, setAjustements] = useSessionStorage(SESSION_KEYS.PLANNING_DYNAMIQUE_AJUSTEMENTS, ajustementsDynamiques)
  const [notifications, setNotifications] = useState([])
  const [isRealTime, setIsRealTime] = useSessionStorage(SESSION_KEYS.PLANNING_DYNAMIQUE_REALTIME, true)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [viewMode, setViewMode] = useSessionStorage(SESSION_KEYS.PLANNING_DYNAMIQUE + '_view', 'timeline')

  // Sauvegarde automatique
  useAutoSave(SESSION_KEYS.PLANNING_DYNAMIQUE, planning)
  useAutoSave(SESSION_KEYS.PLANNING_DYNAMIQUE_AJUSTEMENTS, ajustements)
  useAutoSave(SESSION_KEYS.PLANNING_DYNAMIQUE_REALTIME, isRealTime)

  useEffect(() => {
    let interval
    if (isRealTime) {
      interval = setInterval(() => {
        const newAjustement = {
          id: Date.now(),
          date: new Date().toISOString().split('T')[0],
          heure: new Date().toLocaleTimeString('fr-FR', {
            hour: '2-digit',
            minute: '2-digit',
          }),
          type: ['Urgence', 'Changement', 'Renfort'][Math.floor(Math.random() * 3)],
          description: 'Ajustement automatique détecté',
          niveau: ['Critique', 'Urgent', 'Normal'][Math.floor(Math.random() * 3)],
          action: 'Modification automatique du planning',
          title: 'Nouvel ajustement',
          details: 'Modification du planning en temps réel',
        }

        setAjustements((prev) => {
          const updated = [newAjustement, ...prev].slice(0, 10)
          // La sauvegarde est automatique grâce à useSessionStorage
          return updated
        })
        addNotification(newAjustement)
      }, 30000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isRealTime])

  const addNotification = (ajustement) => {
    const notification = {
      id: Date.now(),
      type: ajustement.niveau === 'Critique' ? 'error' : 'warning',
      title: `${ajustement.type} - ${ajustement.heure}`,
      message: ajustement.description,
      timestamp: new Date(),
    }
    setNotifications((prev) => [notification, ...prev].slice(0, 5))
  }

  const removeNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const handleEventClick = (event) => {
    setSelectedEvent(event)
  }

  const renderAjustementRow = (ajustement) => (
    <>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
        <div className="flex items-center space-x-2">
          <span className="text-lg">
            {ajustement.type === 'Urgence' ? '🚨' : ajustement.type === 'Changement' ? '🔄' : '👥'}
          </span>
          <div>
            <div>{formatDate(ajustement.date)}</div>
            <div className="text-xs text-gray-500">{ajustement.heure}</div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {ajustement.type}
      </td>
      <td className="px-6 py-4 text-sm text-gray-500">
        {ajustement.description}
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span
          className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
            ajustement.niveau === 'Critique'
              ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-md'
              : ajustement.niveau === 'Urgent'
              ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-white shadow-md'
              : 'bg-gradient-to-r from-green-400 to-green-500 text-white shadow-md'
          }`}
        >
          {ajustement.niveau}
        </span>
      </td>
      <td className="px-6 py-4 text-sm text-gray-500">
        <div className="flex items-center space-x-1">
          <span>⚡</span>
          <span className="font-medium">{ajustement.action}</span>
        </div>
      </td>
    </>
  )

  // Données pour graphiques
  const ajustementsParType = [
    { nom: 'Urgence', valeur: ajustements.filter(a => a.type === 'Urgence').length, couleur: '#ef4444' },
    { nom: 'Changement', valeur: ajustements.filter(a => a.type === 'Changement').length, couleur: '#f59e0b' },
    { nom: 'Renfort', valeur: ajustements.filter(a => a.type === 'Renfort').length, couleur: '#3b82f6' },
  ]

  const evolutionAjustements = ajustements.slice().reverse().map((a, idx) => ({
    jour: `J${idx + 1}`,
    nombre: idx + 1,
    niveau: a.niveau === 'Critique' ? 3 : a.niveau === 'Urgent' ? 2 : 1,
  }))

  // Préparer les événements pour la timeline
  const timelineEvents = ajustements.map(a => ({
    id: a.id,
    title: a.title || a.type,
    description: a.description,
    date: formatDate(a.date),
    heure: a.heure,
    type: a.type,
    niveau: a.niveau,
    action: a.action,
    details: a.details,
  }))

  return (
    <div className="space-y-6 animate-fade-in">
      {/* En-tête avec design premium */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-bold text-gray-800 mb-2">
            ⚡ Planning Dynamique
          </h2>
          <p className="text-sm text-gray-500">
            Suivi en temps réel des ajustements et modifications
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <label className="flex items-center space-x-3 cursor-pointer bg-white px-4 py-2 rounded-lg border-2 border-gray-300 shadow-sm">
            <input
              type="checkbox"
              checked={isRealTime}
              onChange={(e) => setIsRealTime(e.target.checked)}
              className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
            />
            <span className="text-sm font-medium text-gray-700">Mode temps réel</span>
            <div className={`w-3 h-3 rounded-full ${isRealTime ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
          </label>
        </div>
      </div>

      {/* Statistiques en temps réel */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard
          title="Ajustements totaux"
          value={ajustements.length}
          subtitle="modifications"
          icon="🔄"
          color="primary"
        />
        <StatCard
          title="Urgences critiques"
          value={ajustements.filter(a => a.niveau === 'Critique').length}
          subtitle="alertes"
          icon="🚨"
          color="primary"
        />
        <StatCard
          title="Modifications urgentes"
          value={ajustements.filter(a => a.niveau === 'Urgent').length}
          subtitle="ajustements"
          icon="⚠️"
          color="yellow"
        />
        <StatCard
          title="Renforts demandés"
          value={ajustements.filter(a => a.type === 'Renfort').length}
          subtitle="demandes"
          icon="👥"
          color="blue"
        />
      </div>

      {/* Notifications en temps réel */}
      {notifications.length > 0 && (
        <div className="card bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-800">Notifications récentes</h3>
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-2 rounded-lg shadow-lg animate-pulse-glow">
              <span className="text-xl">🔔</span>
            </div>
          </div>
          <div className="space-y-2">
            {notifications.map((notification) => (
              <Alert
                key={notification.id}
                type={notification.type}
                title={notification.title}
                message={notification.message}
                onClose={() => removeNotification(notification.id)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Système d'alertes automatisé */}
      <div className="card bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 shadow-2xl border-0">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
          <h3 className="text-2xl font-bold text-white mb-6">Système d'alertes automatisé</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border-2 border-white/30">
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-2xl">🚨</span>
                <h4 className="font-semibold text-white">Alertes stratégiques</h4>
              </div>
              <p className="text-white/90 text-sm mb-2">
                Alertes importantes pour la planification à long terme
              </p>
              <div className="text-3xl font-bold text-white">
                {ajustements.filter((a) => a.niveau === 'Critique').length}
              </div>
            </div>

            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border-2 border-white/30">
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-2xl">📢</span>
                <h4 className="font-semibold text-white">Rappels généraux</h4>
              </div>
              <p className="text-white/90 text-sm mb-2">
                Informations et rappels pour tous les équipages
              </p>
              <div className="text-3xl font-bold text-white">
                {ajustements.filter((a) => a.niveau === 'Urgent').length}
              </div>
            </div>

            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border-2 border-white/30">
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-2xl">⚡</span>
                <h4 className="font-semibold text-white">Dernière minute</h4>
              </div>
              <p className="text-white/90 text-sm mb-2">
                Modifications urgentes du planning en cours
              </p>
              <div className="text-3xl font-bold text-white">
                {ajustements.filter((a) => a.niveau === 'Normal').length}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sélecteur de vue */}
      <div className="flex items-center justify-center space-x-2 bg-white p-2 rounded-xl border-2 border-gray-200 shadow-lg">
        {['timeline', 'calendar', 'chart'].map((mode) => (
          <button
            key={mode}
            onClick={() => setViewMode(mode)}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
              viewMode === mode
                ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {mode === 'timeline' ? '⏱️ Timeline' : mode === 'calendar' ? '📅 Calendrier' : '📊 Graphiques'}
          </button>
        ))}
      </div>

      {/* Visualisations selon le mode */}
      {viewMode === 'timeline' && (
        <div className="card bg-gradient-to-br from-white to-purple-50/30 border-2 border-purple-100 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-1">Timeline des ajustements</h3>
              <p className="text-sm text-gray-600">Chronologie interactive des modifications</p>
            </div>
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-xl shadow-lg">
              <span className="text-2xl">⏱️</span>
            </div>
          </div>
          <Timeline events={timelineEvents} onEventClick={handleEventClick} />
          {selectedEvent && (
            <div className="mt-6 p-4 bg-blue-50 rounded-xl border-2 border-blue-200">
              <h4 className="font-bold text-gray-800 mb-2">Détails de l'événement sélectionné</h4>
              <p className="text-sm text-gray-700">{selectedEvent.description}</p>
              {selectedEvent.action && (
                <p className="text-sm text-gray-700 mt-2">
                  <span className="font-semibold">Action:</span> {selectedEvent.action}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {viewMode === 'calendar' && (
        <div className="card bg-gradient-to-br from-white to-blue-50/30 border-2 border-blue-100 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-1">Planning en temps réel</h3>
              <p className="text-sm text-gray-600">Calendrier avec indicateurs visuels</p>
            </div>
            <div className="bg-blue-500 p-3 rounded-xl shadow-lg">
              <span className="text-2xl">📅</span>
            </div>
          </div>
          <CalendarView
            planning={planning.map(day => {
              const dayAjustements = ajustements.filter(a => a.date === day.date)
              return {
                ...day,
                hasAjustements: dayAjustements.length > 0,
                ajustements: dayAjustements,
              }
            })}
            onDayClick={(date) => console.log('Day clicked', date)}
          />
        </div>
      )}

      {viewMode === 'chart' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card bg-gradient-to-br from-white to-red-50/30 border-2 border-red-100 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-1">Répartition par type</h3>
                <p className="text-sm text-gray-600">Types d'ajustements</p>
              </div>
              <div className="bg-red-500 p-3 rounded-xl shadow-lg">
                <span className="text-2xl">📊</span>
              </div>
            </div>
            <DonutChart
              data={ajustementsParType}
              dataKey="valeur"
              nameKey="nom"
              centerText={{ value: ajustements.length, label: 'Total' }}
            />
          </div>

          <div className="card bg-gradient-to-br from-white to-orange-50/30 border-2 border-orange-100 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-1">Évolution des ajustements</h3>
                <p className="text-sm text-gray-600">Tendance temporelle</p>
              </div>
              <div className="bg-orange-500 p-3 rounded-xl shadow-lg">
                <span className="text-2xl">📈</span>
              </div>
            </div>
            <LineChart
              data={evolutionAjustements}
              dataKey="nombre"
              name="Nombre d'ajustements"
              color="#ef4444"
              showArea={true}
            />
          </div>
        </div>
      )}

      {/* Historique des ajustements */}
      <div className="card bg-gradient-to-br from-white to-gray-50 border-2 border-gray-200 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-1">Historique des ajustements dynamiques</h3>
            <p className="text-sm text-gray-600">Liste complète des modifications</p>
          </div>
          <div className="bg-gradient-to-r from-gray-500 to-gray-600 p-3 rounded-xl shadow-lg">
            <span className="text-2xl">📋</span>
          </div>
        </div>
        <DataTable
          headers={['Date/Heure', 'Type', 'Description', 'Niveau', 'Action']}
          data={ajustements}
          renderRow={renderAjustementRow}
        />
      </div>

      {/* Synchronisation web/mobile */}
      <div className="card bg-gradient-to-r from-blue-500 to-cyan-500 shadow-2xl border-0">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Synchronisation</h3>
              <p className="text-white/90 text-sm mb-2">
                Les modifications du planning sont synchronisées en temps réel entre
                l'interface web et les applications mobiles.
              </p>
              <p className="text-white/80 text-xs">
                Dernière synchronisation : {new Date().toLocaleString('fr-FR')}
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-white font-semibold">Synchronisé</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PlanningDynamique
