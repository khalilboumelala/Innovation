import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0]
    return (
      <div className="bg-white p-4 rounded-lg shadow-xl border-2 border-gray-200">
        <p className="font-semibold text-gray-800 mb-1">{data.name}</p>
        <p className="text-sm text-gray-600">
          <span className="font-medium">Valeur:</span>{' '}
          <span className="font-bold" style={{ color: data.payload.fill }}>
            {data.value}
          </span>
        </p>
        <p className="text-sm text-gray-600">
          <span className="font-medium">Pourcentage:</span>{' '}
          <span className="font-bold">{(data.payload.percent * 100).toFixed(1)}%</span>
        </p>
      </div>
    )
  }
  return null
}

const DonutChart = ({ data, dataKey = 'valeur', nameKey = 'nom', centerText, colors = ['#ef4444', '#f97316', '#3b82f6', '#f59e0b'] }) => {
  return (
    <div className="w-full h-[350px] animate-fade-in relative">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsPieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={110}
            innerRadius={70}
            fill="#8884d8"
            dataKey={dataKey}
            nameKey={nameKey}
            animationDuration={1000}
            animationEasing="ease-out"
          >
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={entry.couleur || colors[index % colors.length]}
                stroke="#fff"
                strokeWidth={3}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            verticalAlign="bottom"
            height={36}
            iconType="circle"
            wrapperStyle={{ paddingTop: '20px' }}
          />
        </RechartsPieChart>
      </ResponsiveContainer>
      {centerText && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-800">{centerText.value}</p>
            <p className="text-sm text-gray-600 mt-1">{centerText.label}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default DonutChart

