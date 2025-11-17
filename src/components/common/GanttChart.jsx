import { useState } from 'react'

const GanttChart = ({ tasks, startDate, endDate }) => {
  const [hoveredTask, setHoveredTask] = useState(null)

  const getDaysBetween = (start, end) => {
    const days = []
    const current = new Date(start)
    const endDate = new Date(end)
    while (current <= endDate) {
      days.push(new Date(current))
      current.setDate(current.getDate() + 1)
    }
    return days
  }

  const getTaskPosition = (task) => {
    const start = new Date(task.startDate)
    const end = new Date(task.endDate)
    const chartStart = new Date(startDate)
    const chartEnd = new Date(endDate)
    
    const totalDays = (chartEnd - chartStart) / (1000 * 60 * 60 * 24)
    const taskStart = (start - chartStart) / (1000 * 60 * 60 * 24)
    const taskDuration = (end - start) / (1000 * 60 * 60 * 24)
    
    return {
      left: (taskStart / totalDays) * 100,
      width: (taskDuration / totalDays) * 100,
    }
  }

  const getColorForType = (type) => {
    switch (type) {
      case 'Équipe 1':
        return 'bg-gradient-to-r from-red-500 to-red-600'
      case 'Équipe 2':
        return 'bg-gradient-to-r from-blue-500 to-blue-600'
      case 'Équipe 3':
        return 'bg-gradient-to-r from-green-500 to-green-600'
      default:
        return 'bg-gradient-to-r from-gray-500 to-gray-600'
    }
  }

  const days = getDaysBetween(startDate, endDate)

  return (
    <div className="w-full overflow-x-auto animate-fade-in">
      <div className="min-w-full">
        {/* Header with dates */}
        <div className="flex border-b-2 border-gray-300 mb-4">
          <div className="w-48 flex-shrink-0 p-3 font-semibold text-gray-700 border-r-2 border-gray-300">
            Équipe / Tâche
          </div>
          <div className="flex-1 flex">
            {days.map((day, idx) => (
              <div
                key={idx}
                className="flex-1 text-center text-xs font-medium text-gray-600 p-2 border-r border-gray-200"
              >
                {day.getDate()}/{day.getMonth() + 1}
              </div>
            ))}
          </div>
        </div>

        {/* Tasks */}
        <div className="space-y-2">
          {tasks.map((task, idx) => {
            const position = getTaskPosition(task)
            const isHovered = hoveredTask === task.id
            const colorClass = getColorForType(task.type)

            return (
              <div
                key={task.id}
                className="relative h-12 flex items-center"
                onMouseEnter={() => setHoveredTask(task.id)}
                onMouseLeave={() => setHoveredTask(null)}
              >
                {/* Task label */}
                <div className="w-48 flex-shrink-0 p-3 border-r-2 border-gray-200 bg-gray-50 font-medium text-sm text-gray-700">
                  {task.name}
                </div>

                {/* Timeline area */}
                <div className="flex-1 relative h-full bg-gray-100">
                  {/* Task bar */}
                  <div
                    className={`absolute h-8 rounded-lg shadow-lg transition-all duration-200 ${colorClass} ${
                      isHovered ? 'h-10 z-10 shadow-2xl' : 'hover:h-9'
                    }`}
                    style={{
                      left: `${position.left}%`,
                      width: `${position.width}%`,
                      top: '50%',
                      transform: 'translateY(-50%)',
                    }}
                  >
                    <div className="h-full flex items-center justify-center text-white text-xs font-semibold px-2">
                      {task.label}
                    </div>

                    {/* Tooltip */}
                    {isHovered && (
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-gray-900 text-white text-xs px-3 py-2 rounded-lg shadow-xl whitespace-nowrap z-20">
                        <div className="font-semibold">{task.name}</div>
                        <div className="text-gray-300 mt-1">
                          {new Date(task.startDate).toLocaleDateString('fr-FR')} - {new Date(task.endDate).toLocaleDateString('fr-FR')}
                        </div>
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
                          <div className="border-4 border-transparent border-t-gray-900"></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default GanttChart

