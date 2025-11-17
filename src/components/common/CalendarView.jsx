import { useState } from 'react'
import { formatDate } from '../../utils/dateUtils'

const CalendarView = ({ planning, onDayClick, selectedDate }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const getDaysInMonth = (date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []
    
    // Jours du mois précédent
    const prevMonth = new Date(year, month - 1, 0)
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      days.push({
        date: new Date(year, month - 1, prevMonth.getDate() - i),
        isCurrentMonth: false,
        isToday: false,
      })
    }

    // Jours du mois actuel
    const today = new Date()
    for (let day = 1; day <= daysInMonth; day++) {
      const dayDate = new Date(year, month, day)
      days.push({
        date: dayDate,
        isCurrentMonth: true,
        isToday: dayDate.toDateString() === today.toDateString(),
      })
    }

    // Jours du mois suivant pour compléter la grille
    const remainingDays = 42 - days.length
    for (let day = 1; day <= remainingDays; day++) {
      days.push({
        date: new Date(year, month + 1, day),
        isCurrentMonth: false,
        isToday: false,
      })
    }

    return days
  }

  const getPlanningForDate = (date) => {
    const dateStr = date.toISOString().split('T')[0]
    return planning.find((p) => p.date === dateStr)
  }

  const monthNames = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
  ]

  const weekDays = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam']

  const days = getDaysInMonth(currentMonth)

  const navigateMonth = (direction) => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + direction, 1))
  }

  return (
    <div className="card bg-gradient-to-br from-white to-gray-50 border-2 border-gray-200 shadow-xl animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigateMonth(-1)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          ←
        </button>
        <h3 className="text-2xl font-bold text-gray-800">
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </h3>
        <button
          onClick={() => navigateMonth(1)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          →
        </button>
      </div>

      {/* Week Days Header */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {weekDays.map((day) => (
          <div key={day} className="text-center text-sm font-semibold text-gray-600 py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2">
        {days.map((day, index) => {
          const dayPlanning = getPlanningForDate(day.date)
          const isSelected = selectedDate && day.date.toDateString() === selectedDate.toDateString()
          const hasPlanning = !!dayPlanning

          return (
            <div
              key={index}
              onClick={() => onDayClick && onDayClick(day.date)}
              className={`
                aspect-square p-2 rounded-lg border-2 transition-all duration-200 cursor-pointer
                ${!day.isCurrentMonth ? 'opacity-30' : ''}
                ${day.isToday ? 'border-red-500 bg-red-50' : 'border-gray-200'}
                ${isSelected ? 'ring-4 ring-red-400 ring-offset-2 bg-red-100' : ''}
                ${hasPlanning ? 'bg-gradient-to-br from-blue-50 to-red-50 hover:from-blue-100 hover:to-red-100' : 'hover:bg-gray-50'}
                hover:shadow-md transform hover:scale-105
              `}
            >
              <div className="text-sm font-semibold text-gray-800 mb-1">
                {day.date.getDate()}
              </div>
              {hasPlanning && (
                <div className="space-y-1">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    {dayPlanning.equipe3 && (
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    )}
                  </div>
                  <div className="text-xs text-gray-600 font-medium">
                    {dayPlanning.equipe1.length + dayPlanning.equipe2.length + (dayPlanning.equipe3?.length || 0)} pompiers
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center space-x-6 mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-red-500 rounded-full"></div>
          <span className="text-sm text-gray-600">Équipe 1</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
          <span className="text-sm text-gray-600">Équipe 2</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-green-500 rounded-full"></div>
          <span className="text-sm text-gray-600">Équipe 3</span>
        </div>
      </div>
    </div>
  )
}

export default CalendarView

