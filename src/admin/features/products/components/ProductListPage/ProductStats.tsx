import { Package, Eye, PowerOff, Database } from 'lucide-react'
import { useProductStats } from '../../hooks/useProduct'
import { Skeleton } from '@/components/ui/skeleton'

export default function ProductStats() {
  const { data, isLoading } = useProductStats()
  const statsData = data?.data

  const stats = [
    {
      label: 'Total Products',
      value: statsData?.totalProducts ?? 0,
      icon: Package,
      color: 'text-blue-500',
    },
    {
      label: 'Active Products',
      value: statsData?.activeProducts ?? 0,
      icon: Eye,
      color: 'text-green-500',
    },
    {
      label: 'Inactive',
      value: statsData?.inactiveProducts ?? 0,
      icon: PowerOff,
      color: 'text-amber-500',
    },
    {
      label: 'Total Stock',
      value: statsData?.totalStock ?? 0,
      icon: Database,
      color: 'text-purple-500',
    },
  ]

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
            <Skeleton className="h-3 w-24 mb-3" />
            <Skeleton className="h-8 w-16" />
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
            className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm group hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                {stat.label}
              </p>
              <Icon
                size={16}
                className={`${stat.color} opacity-70 group-hover:opacity-100 transition-all`}
              />
            </div>
            <p className="text-2xl font-bold text-gray-900">{stat.value.toLocaleString()}</p>
          </div>
        )
      })}
    </div>
  )
}
