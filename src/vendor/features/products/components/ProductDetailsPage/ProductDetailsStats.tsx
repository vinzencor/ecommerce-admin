import { Package, TrendingUp, AlertCircle, Eye } from 'lucide-react'

export default function ProductDetailsStats() {
  const stats = [
    { label: 'Total Sales', value: '1,234', icon: TrendingUp, color: 'text-gray-900' },
    { label: 'Views', value: '45.2k', icon: Eye, color: 'text-gray-900' },
    { label: 'Current Stock', value: '89', icon: Package, color: 'text-gray-900' },
    { label: 'Pending Orders', value: '12', icon: AlertCircle, color: 'text-red-500' },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-8">
      {stats.map((stat, idx) => (
        <div
          key={idx}
          className="p-6 rounded-3xl bg-white border border-gray-100 shadow-sm transition-all hover:shadow-md hover:-translate-y-1"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-2xl bg-gray-50 ${stat.color}`}>
              <stat.icon size={20} />
            </div>
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">
              {stat.label}
            </p>
            <h4 className="text-2xl font-black text-gray-900">{stat.value}</h4>
          </div>
        </div>
      ))}
    </div>
  )
}
