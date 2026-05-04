import { useState, useEffect } from 'react'
import StatsCards from '../components/StatsCards'
import RevenueChart from '../components/RevenueChart'
import SalesByCategory from '../components/SalesByCategory'
import RecentOrders from '../components/RecentOrders'
import { Calendar, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getDashboardSummary } from '@/admin/features/reports/api/reports.api'

export default function DashboardPage() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const summary = await getDashboardSummary()
        setData(summary)
      } catch (error) {
        console.error('Failed to fetch dashboard summary:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) return <div className="p-8 text-center">Loading Dashboard...</div>

  return (
    <div className="space-y-8 pb-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-1">Welcome back !</h1>
          <p className="text-gray-500 font-medium">
            Here's what's happening with your store today.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="h-11 rounded-xl border-gray-200 bg-white font-bold text-gray-600"
          >
            <Calendar size={18} className="mr-2" />
            Last 30 Days
          </Button>
          <Button className="h-11 rounded-xl bg-gray-900 hover:bg-black text-white font-bold shadow-lg shadow-gray-200">
            Download Report
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <StatsCards data={data} />

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChart data={data?.trend} />
        </div>
        <div>
          <SalesByCategory data={data?.categoryRevenue} />
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentOrders />
        <div className="bg-linear-to-br from-blue-600 to-indigo-700 rounded-2xl p-8 text-white relative overflow-hidden shadow-xl shadow-blue-100">
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-4">Enterprise Insights</h3>
            <p className="text-blue-50 opacity-90 mb-6 leading-relaxed">
              Your store has seen a growth in revenue compared to last month.
              Consider launching a loyalty program to further boost results.
            </p>
            <Button className="bg-white text-blue-600 hover:bg-blue-50 font-bold h-11 px-8 rounded-xl transition-all active:scale-95">
              Explore Analytics
            </Button>
          </div>
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <TrendingUp size={120} />
          </div>
        </div>
      </div>
    </div>
  )
}
