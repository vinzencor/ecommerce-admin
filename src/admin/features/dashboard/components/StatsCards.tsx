import { TrendingUp, TrendingDown, DollarSign, ShoppingBag, Users, BarChart3 } from 'lucide-react'

export default function StatsCards({ data }: { data?: any }) {
  const stats = [
    {
      label: 'Total Revenue',
      value: `₹${data?.totalRevenue?.toLocaleString() || 0}`,
      trend: '+0%',
      isUp: true,
      icon: DollarSign,
      color: 'blue',
    },
    {
      label: 'Orders',
      value: data?.totalOrders?.toLocaleString() || 0,
      trend: '+0%',
      isUp: true,
      icon: ShoppingBag,
      color: 'indigo',
    },
    {
      label: 'Avg Order Value',
      value: `₹${Math.floor(data?.totalRevenue / (data?.totalOrders || 1)).toLocaleString()}`,
      trend: '+0%',
      isUp: true,
      icon: Users,
      color: 'green',
    },
    {
      label: 'Conversion Rate',
      value: '4.2%',
      trend: '+0%',
      isUp: true,
      icon: BarChart3,
      color: 'amber',
    },
  ]
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, idx) => {
        const Icon = stat.icon
        return (
          <div
            key={idx}
            className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group"
          >
            <div className="flex items-center justify-between mb-4">
              <div
                className={`p-2.5 bg-${stat.color}-50 text-${stat.color}-600 rounded-xl group-hover:scale-110 transition-transform`}
              >
                <Icon size={20} />
              </div>
              <div
                className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg ${
                  stat.isUp ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                }`}
              >
                {stat.isUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {stat.trend}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">{stat.label}</p>
              <h3 className="text-2xl font-bold text-gray-900 tracking-tight">{stat.value}</h3>
            </div>
          </div>
        )
      })}
    </div>
  )
}
