import { Wallet, Clock, CheckCircle2, ShoppingBag } from 'lucide-react'
import { useFinancialStats } from '../../hooks/useFinancial'
import { Skeleton } from '@/components/ui/skeleton'

export default function PayoutStats() {
  const { data, isLoading } = useFinancialStats()
  const statsData = data?.data

  const stats = [
    {
      label: 'Total Revenue',
      value: `₹${(statsData?.totalEarnings ?? 0).toLocaleString()}`,
      icon: Wallet,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50/50',
    },
    {
      label: 'Pending Payout',
      value: `₹${(statsData?.pendingPayout ?? 0).toLocaleString()}`,
      icon: Clock,
      color: 'text-amber-500',
      bgColor: 'bg-amber-50/50',
    },
    {
      label: 'Last Payout',
      value: `₹${(statsData?.lastPayout ?? 0).toLocaleString()}`,
      icon: CheckCircle2,
      color: 'text-green-500',
      bgColor: 'bg-green-50/50',
    },
    {
      label: 'Total Sales',
      value: (statsData?.totalOrders ?? 0).toLocaleString(),
      icon: ShoppingBag,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50/50',
    },
  ]

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm animate-pulse"
          >
            <Skeleton className="h-4 w-24 mb-4" />
            <Skeleton className="h-8 w-32" />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, idx) => {
        const Icon = stat.icon
        return (
          <div
            key={idx}
            className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm group hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <div
                className={`p-2.5 ${stat.bgColor} rounded-2xl group-hover:scale-110 transition-transform duration-300`}
              >
                <Icon size={20} className={stat.color} />
              </div>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                Real-time
              </span>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
                {stat.label}
              </p>
              <p className="text-2xl font-black text-gray-900 tracking-tight">{stat.value}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
