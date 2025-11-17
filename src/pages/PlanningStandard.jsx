import { useState, useEffect } from 'react'
import DataTable from '../components/common/DataTable'
import Alert from '../components/common/Alert'
import CalendarView from '../components/common/CalendarView'
import GanttChart from '../components/common/GanttChart'
import DonutChart from '../components/common/DonutChart'
import StatCard from '../components/common/StatCard'
import { planningStandard, pompiers } from '../data/mockData'
import { formatDate } from '../utils/dateUtils'
import { useSessionStorage, useAutoSave } from '../hooks/useSessionStorage'
import { SESSION_KEYS } from '../utils/sessionStorage'

const PlanningStandard = () => {
  // Utilisation de sessionStorage pour persister les données
  const [planning, setPlanning] = useSessionStorage(SESSION_KEYS.PLANNING_STANDARD, [])
  const [isGenerating, setIsGenerating] = useState(false)
  const [isGenerated, setIsGenerated] = useSessionStorage(SESSION_KEYS.PLANNING_STANDARD_GENERATED, false)
  const [selectedWeekStr, setSelectedWeekStr] = useSessionStorage(SESSION_KEYS.PLANNING_STANDARD + '_week', new Date().toISOString())
  const selectedWeek = new Date(selectedWeekStr)
  const setSelectedWeek = (date) => {
    const dateStr = typeof date === 'string' ? date : date.toISOString()
    setSelectedWeekStr(dateStr)
  }
  const [selectedDate, setSelectedDate] = useState(null)
  const [viewMode, setViewMode] = useSessionStorage(SESSION_KEYS.PLANNING_STANDARD + '_view', 'calendar')

  // Sauvegarde automatique du planning
  useAutoSave(SESSION_KEYS.PLANNING_STANDARD, planning)
  useAutoSave(SESSION_KEYS.PLANNING_STANDARD_GENERATED, isGenerated)

  useEffect(() => {
    // Charger depuis sessionStorage ou utiliser les données mock si vide
    if (planning.length === 0 && planningStandard.length > 0) {
      setPlanning(planningStandard)
      setIsGenerated(true)
    }
  }, [])

  const handleGeneratePlanning = async () => {
    setIsGenerating(true)
    
    setTimeout(() => {
      const generatedPlanning = planningStandard.map((day) => ({
        ...day,
        status: 'Généré',
      }))
      
      setPlanning(generatedPlanning)
      setIsGenerated(true)
      setIsGenerating(false)
    }, 2000)
  }

  const handleExport = () => {
    const dataStr = JSON.stringify(planning, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `planning-${formatDate(new Date())}.json`
    link.click()
  }

  const handlePrint = () => {
    window.print()
  }

  const handleDayClick = (date) => {
    setSelectedDate(date)
  }

  const renderPlanningRow = (day) => (
    <>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
        <div className="flex items-center space-x-2">
          <span className="text-lg">📅</span>
          <span>{day.jour}</span>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {formatDate(day.date)}
      </td>
      <td className="px-6 py-4 text-sm text-gray-500">
        <div className="space-y-2">
          {day.equipe1.map((pompier, idx) => (
            <div key={idx} className="flex items-center space-x-2 p-2 bg-red-50 rounded-lg border border-red-200">
              <span className="w-3 h-3 bg-red-500 rounded-full"></span>
              <span className="font-medium">{pompier}</span>
            </div>
          ))}
        </div>
      </td>
      <td className="px-6 py-4 text-sm text-gray-500">
        <div className="space-y-2">
          {day.equipe2.map((pompier, idx) => (
            <div key={idx} className="flex items-center space-x-2 p-2 bg-blue-50 rounded-lg border border-blue-200">
              <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
              <span className="font-medium">{pompier}</span>
            </div>
          ))}
        </div>
      </td>
      <td className="px-6 py-4 text-sm text-gray-500">
        <div className="space-y-2">
          {day.equipe3?.map((pompier, idx) => (
            <div key={idx} className="flex items-center space-x-2 p-2 bg-green-50 rounded-lg border border-green-200">
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              <span className="font-medium">{pompier}</span>
            </div>
          ))}
        </div>
      </td>
    </>
  )

  const availablePompiers = pompiers.filter((p) => p.disponibilite)

  // Données pour Gantt Chart
  const ganttTasks = planning.map((day, idx) => ({
    id: idx,
    name: `Jour ${day.jour}`,
    type: 'Équipe 1',
    startDate: day.date,
    endDate: day.date,
    label: `${day.equipe1.length} pompiers`,
  }))

  // Données pour donut chart (répartition par équipe)
  const repartitionEquipes = [
    { nom: 'Équipe 1', valeur: planning.reduce((sum, d) => sum + d.equipe1.length, 0), couleur: '#ef4444' },
    { nom: 'Équipe 2', valeur: planning.reduce((sum, d) => sum + d.equipe2.length, 0), couleur: '#3b82f6' },
    { nom: 'Équipe 3', valeur: planning.reduce((sum, d) => sum + (d.equipe3?.length || 0), 0), couleur: '#10b981' },
  ]

  const startDate = planning.length > 0 ? planning[0].date : new Date().toISOString().split('T')[0]
  const endDate = planning.length > 0 ? planning[planning.length - 1].date : new Date().toISOString().split('T')[0]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* En-tête avec design premium */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-bold text-gray-800 mb-2">
            📅 Planning Standard
          </h2>
          <p className="text-sm text-gray-500">
            Génération automatique et visualisation des plannings
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <input
            type="week"
            value={selectedWeek.toISOString().slice(0, 10)}
            onChange={(e) => {
              const date = new Date(e.target.value)
              setSelectedWeek(date)
            }}
            className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white shadow-sm font-medium"
          />
        </div>
      </div>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard
          title="Pompiers disponibles"
          value={`${availablePompiers.length}/${pompiers.length}`}
          subtitle="effectifs"
          icon="👥"
          color="blue"
        />
        <StatCard
          title="Équipes formées"
          value={planning.length > 0 ? '3' : '0'}
          subtitle="équipes"
          icon="🚒"
          color="primary"
        />
        <StatCard
          title="Jours planifiés"
          value={planning.length}
          subtitle="jours"
          icon="📆"
          color="green"
        />
        <StatCard
          title="Total affectations"
          value={planning.reduce((sum, d) => sum + d.equipe1.length + d.equipe2.length + (d.equipe3?.length || 0), 0)}
          subtitle="pompiers"
          icon="✅"
          color="orange"
        />
      </div>

      {/* Actions et génération */}
      <div className="card bg-gradient-to-r from-blue-500 via-red-500 to-orange-500 shadow-2xl border-0">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Génération automatique du planning
              </h3>
              <p className="text-white/90 text-sm">
                Le planning est généré automatiquement par l'algorithme en utilisant les données du module Prédiction.
              </p>
            </div>
            <div className="flex flex-col space-y-2">
              <button
                onClick={handleGeneratePlanning}
                disabled={isGenerating || isGenerated}
                className={`bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg border-2 border-white/30 ${
                  isGenerating || isGenerated ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isGenerating
                  ? '⏳ Génération en cours...'
                  : isGenerated
                  ? '✅ Planning généré'
                  : '🚀 Start - Générer le planning'}
              </button>
              {isGenerated && (
                <div className="flex space-x-2">
                  <button onClick={handleExport} className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-4 py-2 rounded-lg text-sm font-medium transition-all">
                    📥 Exporter
                  </button>
                  <button onClick={handlePrint} className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-4 py-2 rounded-lg text-sm font-medium transition-all">
                    🖨️ Imprimer
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Sélecteur de vue */}
      {isGenerated && planning.length > 0 && (
        <div className="flex items-center justify-center space-x-2 bg-white p-2 rounded-xl border-2 border-gray-200 shadow-lg">
          {['calendar', 'table', 'gantt'].map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                viewMode === mode
                  ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {mode === 'calendar' ? '📅 Calendrier' : mode === 'table' ? '📋 Tableau' : '📊 Gantt'}
            </button>
          ))}
        </div>
      )}

      {/* Visualisations selon le mode */}
      {isGenerated && planning.length > 0 ? (
        <>
          {viewMode === 'calendar' && (
            <CalendarView
              planning={planning}
              onDayClick={handleDayClick}
              selectedDate={selectedDate}
            />
          )}

          {viewMode === 'table' && (
            <div className="card bg-gradient-to-br from-white to-gray-50 border-2 border-gray-200 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-1">Planning de la semaine</h3>
                  <p className="text-sm text-gray-600">Vue détaillée par jour</p>
                </div>
                <div className="bg-gradient-to-r from-red-500 to-orange-500 p-3 rounded-xl shadow-lg">
                  <span className="text-2xl">📋</span>
                </div>
              </div>
              <DataTable
                headers={['Jour', 'Date', 'Équipe 1', 'Équipe 2', 'Équipe 3']}
                data={planning}
                renderRow={renderPlanningRow}
              />
            </div>
          )}

          {viewMode === 'gantt' && (
            <div className="card bg-gradient-to-br from-white to-blue-50/30 border-2 border-blue-100 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-1">Diagramme de Gantt</h3>
                  <p className="text-sm text-gray-600">Visualisation temporelle des affectations</p>
                </div>
                <div className="bg-blue-500 p-3 rounded-xl shadow-lg">
                  <span className="text-2xl">📊</span>
                </div>
              </div>
              <GanttChart
                tasks={ganttTasks}
                startDate={startDate}
                endDate={endDate}
              />
            </div>
          )}

          {/* Graphiques de répartition */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card bg-gradient-to-br from-white to-red-50/30 border-2 border-red-100 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-1">Répartition par équipe</h3>
                  <p className="text-sm text-gray-600">Distribution des effectifs</p>
                </div>
                <div className="bg-red-500 p-3 rounded-xl shadow-lg">
                  <span className="text-2xl">👥</span>
                </div>
              </div>
              <DonutChart
                data={repartitionEquipes}
                dataKey="valeur"
                nameKey="nom"
                centerText={{ value: availablePompiers.length, label: 'Total' }}
              />
            </div>

            {/* Détails du jour sélectionné */}
            {selectedDate && (
              <div className="card bg-gradient-to-br from-white to-blue-50/30 border-2 border-blue-100 shadow-xl">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-1">Détails du jour</h3>
                    <p className="text-sm text-gray-600">{formatDate(selectedDate)}</p>
                  </div>
                  <div className="bg-blue-500 p-3 rounded-xl shadow-lg">
                    <span className="text-2xl">📅</span>
                  </div>
                </div>
                {(() => {
                  const dayPlanning = planning.find((p) => p.date === selectedDate.toISOString().split('T')[0])
                  if (!dayPlanning) {
                    return <p className="text-gray-500">Aucun planning pour ce jour</p>
                  }
                  const teamConfigs = [
                    { color: 'red', bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-800', dot: 'bg-red-500' },
                    { color: 'blue', bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800', dot: 'bg-blue-500' },
                    { color: 'green', bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-800', dot: 'bg-green-500' },
                  ]
                  
                  return (
                    <div className="space-y-4">
                      {['equipe1', 'equipe2', 'equipe3'].map((equipe, idx) => {
                        const team = dayPlanning[equipe]
                        if (!team || team.length === 0) return null
                        const config = teamConfigs[idx]
                        return (
                          <div key={equipe} className={`p-4 ${config.bg} rounded-lg border-2 ${config.border}`}>
                            <h4 className={`font-bold ${config.text} mb-2`}>
                              Équipe {idx + 1} ({team.length} pompiers)
                            </h4>
                            <div className="space-y-1">
                              {team.map((pompier, i) => (
                                <div key={i} className="flex items-center space-x-2">
                                  <span className={`w-2 h-2 ${config.dot} rounded-full`}></span>
                                  <span className="text-sm text-gray-700">{pompier}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )
                })()}
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="card bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-dashed border-gray-300 shadow-lg">
          <div className="text-center py-12">
            <span className="text-6xl mb-4 block animate-pulse">📅</span>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              Aucun planning généré
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Cliquez sur "Start" pour générer automatiquement le planning de la semaine
            </p>
            <button onClick={handleGeneratePlanning} className="btn-primary">
              🚀 Générer le planning
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default PlanningStandard
