import { useState } from 'react'

const Timeline = ({ events, onEventClick }) => {
  const [selectedEvent, setSelectedEvent] = useState(null)

  const getEventColor = (type) => {
    switch (type) {
      case 'Urgence':
        return 'bg-red-500'
      case 'Changement':
        return 'bg-yellow-500'
      case 'Renfort':
        return 'bg-blue-500'
      default:
        return 'bg-gray-500'
    }
  }

  const getEventIcon = (type) => {
    switch (type) {
      case 'Urgence':
        return '🚨'
      case 'Changement':
        return '🔄'
      case 'Renfort':
        return '👥'
      default:
        return '📌'
    }
  }

  return (
    <div className="relative animate-fade-in">
      {/* Timeline Line */}
      <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-red-400 via-yellow-400 to-green-400"></div>

      {/* Events */}
      <div className="relative space-y-8">
        {events.map((event, index) => {
          const isSelected = selectedEvent === event.id
          const color = getEventColor(event.type)
          const icon = getEventIcon(event.type)

          return (
            <div
              key={event.id}
              className="relative flex items-start space-x-4 cursor-pointer group"
              onClick={() => {
                setSelectedEvent(event.id)
                if (onEventClick) onEventClick(event)
              }}
            >
              {/* Timeline Dot */}
              <div className="relative z-10">
                <div
                  className={`w-16 h-16 rounded-full ${color} flex items-center justify-center text-2xl shadow-lg transform transition-all duration-300 ${
                    isSelected ? 'scale-125 ring-4 ring-offset-2 ring-red-300' : 'group-hover:scale-110'
                  }`}
                >
                  {icon}
                </div>
              </div>

              {/* Event Content */}
              <div
                className={`flex-1 bg-white rounded-xl shadow-lg p-6 border-2 transition-all duration-300 ${
                  isSelected
                    ? 'border-red-500 shadow-2xl transform scale-105'
                    : 'border-gray-200 group-hover:border-red-300 group-hover:shadow-xl'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-2xl">{icon}</span>
                      <h4 className="text-lg font-bold text-gray-800">{event.title}</h4>
                      <span
                        className={`px-3 py-1 text-xs font-semibold rounded-full ${
                          event.niveau === 'Critique'
                            ? 'bg-red-100 text-red-800'
                            : event.niveau === 'Urgent'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {event.niveau}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-gray-800">{event.date}</div>
                    <div className="text-xs text-gray-500">{event.heure}</div>
                  </div>
                </div>

                {event.details && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <p className="text-sm text-gray-700">{event.details}</p>
                  </div>
                )}

                {isSelected && event.action && (
                  <div className="mt-4 p-3 bg-red-50 rounded-lg border border-red-200">
                    <p className="text-sm font-medium text-red-800">
                      <span className="font-bold">Action:</span> {event.action}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Timeline

