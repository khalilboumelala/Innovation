import { useState } from 'react'
import Navigation from './components/layout/Navigation'
import Dashboard from './pages/Dashboard'
import Prediction from './pages/Prediction'
import PlanningStandard from './pages/PlanningStandard'
import PlanningDynamique from './pages/PlanningDynamique'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'prediction', label: 'Prédiction', icon: '🔮' },
    { id: 'planning-standard', label: 'Planning Standard', icon: '📅' },
    { id: 'planning-dynamique', label: 'Planning Dynamique', icon: '⚡' },
  ]

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'prediction':
        return <Prediction />
      case 'planning-standard':
        return <PlanningStandard />
      case 'planning-dynamique':
        return <PlanningDynamique />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation 
        tabs={tabs} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />
      <main className="container mx-auto px-4 py-8">
        {renderContent()}
      </main>
    </div>
  )
}

export default App

