import { useState } from 'react'

const Heatmap = ({ data, xLabels, yLabels, colorScale = ['#fee2e2', '#fca5a5', '#f87171', '#ef4444', '#dc2626'] }) => {
  const [hoveredCell, setHoveredCell] = useState(null)

  const getColor = (value, maxValue) => {
    if (!maxValue || maxValue === 0) return colorScale[0]
    const ratio = value / maxValue
    const index = Math.floor(ratio * (colorScale.length - 1))
    return colorScale[index] || colorScale[colorScale.length - 1]
  }

  if (!data || !Array.isArray(data) || data.length === 0) {
    return <div className="text-center text-gray-500 p-8">Aucune donnée disponible</div>
  }

  const maxValue = Math.max(...data.flat().map(row => Array.isArray(row) ? Math.max(...row) : 0))

  return (
    <div className="w-full overflow-x-auto animate-fade-in">
      <div className="inline-block min-w-full">
        <div className="flex">
          {/* Y Labels */}
          <div className="flex flex-col pr-4">
            <div className="h-12"></div>
            {yLabels.map((label, idx) => (
              <div
                key={idx}
                className="h-12 flex items-center justify-end text-sm font-medium text-gray-700 pr-2"
              >
                {label}
              </div>
            ))}
          </div>

          {/* Heatmap Grid */}
          <div className="flex-1">
            {/* X Labels */}
            <div className="flex mb-2">
              {xLabels.map((label, idx) => (
                <div
                  key={idx}
                  className="flex-1 text-center text-xs font-medium text-gray-700"
                >
                  {label}
                </div>
              ))}
            </div>

            {/* Cells */}
            <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${xLabels.length}, 1fr)` }}>
              {data.map((row, rowIdx) =>
                row.map((value, colIdx) => {
                  const cellKey = `${rowIdx}-${colIdx}`
                  const isHovered = hoveredCell === cellKey
                  const color = getColor(value, maxValue)

                  return (
                    <div
                      key={cellKey}
                      className="relative group"
                      style={{ aspectRatio: '1' }}
                      onMouseEnter={() => setHoveredCell(cellKey)}
                      onMouseLeave={() => setHoveredCell(null)}
                    >
                      <div
                        className={`w-full h-full rounded transition-all duration-200 ${
                          isHovered ? 'scale-110 z-10 shadow-lg' : 'hover:scale-105'
                        }`}
                        style={{
                          backgroundColor: color,
                          border: isHovered ? '2px solid #fff' : '1px solid rgba(255,255,255,0.2)',
                        }}
                      >
                        {isHovered && (
                          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-3 py-2 rounded-lg shadow-xl whitespace-nowrap z-20">
                            <div className="font-semibold">{yLabels[rowIdx]} - {xLabels[colIdx]}</div>
                            <div className="text-center mt-1">Valeur: {value}</div>
                            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
                              <div className="border-4 border-transparent border-t-gray-900"></div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-end mt-4 space-x-2">
          <span className="text-xs text-gray-600">Faible</span>
          <div className="flex space-x-1">
            {colorScale.map((color, idx) => (
              <div
                key={idx}
                className="w-6 h-4 rounded"
                style={{ backgroundColor: color }}
              ></div>
            ))}
          </div>
          <span className="text-xs text-gray-600">Élevé</span>
        </div>
      </div>
    </div>
  )
}

export default Heatmap

