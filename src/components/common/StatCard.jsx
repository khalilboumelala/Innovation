const StatCard = ({ title, value, subtitle, icon, color = 'primary', trend, trendValue }) => {
  const colorConfig = {
    primary: {
      bg: 'bg-gradient-to-br from-red-50 to-red-100',
      border: 'border-red-200',
      text: 'text-red-700',
      iconBg: 'bg-red-500',
      gradient: 'from-red-500 to-red-600',
    },
    blue: {
      bg: 'bg-gradient-to-br from-blue-50 to-blue-100',
      border: 'border-blue-200',
      text: 'text-blue-700',
      iconBg: 'bg-blue-500',
      gradient: 'from-blue-500 to-blue-600',
    },
    green: {
      bg: 'bg-gradient-to-br from-green-50 to-green-100',
      border: 'border-green-200',
      text: 'text-green-700',
      iconBg: 'bg-green-500',
      gradient: 'from-green-500 to-green-600',
    },
    yellow: {
      bg: 'bg-gradient-to-br from-yellow-50 to-yellow-100',
      border: 'border-yellow-200',
      text: 'text-yellow-700',
      iconBg: 'bg-yellow-500',
      gradient: 'from-yellow-500 to-yellow-600',
    },
    orange: {
      bg: 'bg-gradient-to-br from-orange-50 to-orange-100',
      border: 'border-orange-200',
      text: 'text-orange-700',
      iconBg: 'bg-orange-500',
      gradient: 'from-orange-500 to-orange-600',
    },
  }

  const config = colorConfig[color] || colorConfig.primary

  return (
    <div className={`card border-2 ${config.border} ${config.bg} shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 animate-fade-in`}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className={`text-sm font-medium ${config.text} opacity-80 mb-1`}>{title}</p>
          <p className={`text-4xl font-bold ${config.text} mt-2 mb-1`}>{value}</p>
          {subtitle && <p className={`text-xs ${config.text} opacity-70`}>{subtitle}</p>}
          {trend && trendValue && (
            <div className="flex items-center mt-2">
              <span className={`text-xs font-semibold ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {trend === 'up' ? '↑' : '↓'} {trendValue}
              </span>
              <span className="text-xs text-gray-500 ml-1">vs mois dernier</span>
            </div>
          )}
        </div>
        {icon && (
          <div className={`${config.iconBg} p-3 rounded-xl shadow-md`}>
            <span className="text-3xl">{icon}</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default StatCard

