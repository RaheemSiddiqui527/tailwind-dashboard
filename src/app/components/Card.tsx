import { TrendingUp, TrendingDown } from 'lucide-react'

type StatCardProps = {
  title: string
  value: string | number
  icon?: React.ReactNode
  color?: string // example: 'text-blue-600'
  change?: string
  trend?: 'up' | 'down'
}

export default function StatCard({ 
  title, 
  value, 
  icon, 
  color = 'text-gray-700',
  change,
  trend
}: StatCardProps) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
          {change && (
            <div className={`flex items-center mt-2 ${
              trend === 'up' ? 'text-green-600' : 'text-red-600'
            }`}>
              {trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              <span className="text-sm font-medium ml-1">{change}</span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-2xl ${
          color === 'text-blue-600' ? 'bg-blue-100' :
          color === 'text-green-600' ? 'bg-green-100' :
          color === 'text-purple-600' ? 'bg-purple-100' :
          color === 'text-orange-600' ? 'bg-orange-100' :
          'bg-gray-100'
        }`}>
          <div className={`text-2xl ${color}`}>{icon}</div>
        </div>
      </div>
    </div>
  )
}
