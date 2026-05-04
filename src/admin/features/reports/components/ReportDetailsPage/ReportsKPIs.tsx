import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingBag,
  Users,
  Wallet,
  Activity,
  Tag,
} from 'lucide-react'
import { useMemo } from 'react'

interface ReportsKPIsProps {
  reportId?: string
  reportData?: any
}


export default function ReportsKPIs({ reportId, reportData }: ReportsKPIsProps) {

  const stats = useMemo(() => {
    if (!reportData) return []

    switch (reportId) {
      case 'sales':
        return [
          {
            label: 'Total Revenue',
            value: `₹${reportData.totalRevenue?.toLocaleString() || 0}`,
            trend: '+0%',
            isUp: true,
            icon: DollarSign,
            color: 'blue',
          },
          {
            label: 'Total Orders',
            value: reportData.totalOrders?.toLocaleString() || 0,
            trend: '+0%',
            isUp: true,
            icon: ShoppingBag,
            color: 'indigo',
          },
          {
            label: 'Avg Order Value',
            value: `₹${Math.floor(reportData.totalRevenue / (reportData.totalOrders || 1)).toLocaleString()}`,
            trend: '+0%',
            isUp: true,
            icon: Activity,
            color: 'emerald',
          },
        ]
      case 'users':
        return [
          {
            label: 'Total Users',
            value: reportData.totalUsers?.toLocaleString() || 0,
            trend: '+0%',
            isUp: true,
            icon: Users,
            color: 'green',
          },
        ]
      case 'orders':
        const total = reportData.statusStats?.reduce((sum: number, s: any) => sum + s.count, 0) || 0
        return [
          {
            label: 'Total Orders',
            value: total.toLocaleString(),
            trend: '+0%',
            isUp: true,
            icon: ShoppingBag,
            color: 'indigo',
          },
        ]
      case 'products':
        return [
          {
            label: 'Top Product Revenue',
            value: `₹${reportData.topProducts?.[0]?.revenue.toLocaleString() || 0}`,
            trend: '+0%',
            isUp: true,
            icon: DollarSign,
            color: 'blue',
          },
        ]
      case 'vendors':
        return [
            {
                label: 'Top Vendor Revenue',
                value: `₹${reportData.topVendors?.[0]?.revenue.toLocaleString() || 0}`,
                trend: '+0%',
                isUp: true,
                icon: Wallet,
                color: 'purple',
              },
        ]
      case 'coupons':
        return [
            {
                label: 'Total Coupons',
                value: reportData.coupons?.length.toLocaleString() || 0,
                trend: '+0%',
                isUp: true,
                icon: Tag,
                color: 'rose',
              },
        ]
      default:
        return []
    }
  }, [reportId, reportData])

  if (stats.length === 0) return null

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
