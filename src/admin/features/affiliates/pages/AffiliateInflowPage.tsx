import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  BarChart3,
  TrendingUp,
  Users,
  ShoppingBag,
  Calendar,
  Download,
  Filter,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function AffiliateInflowPage() {
  const navigate = useNavigate()

  // Mock data for the specific affiliate
  const affiliate = {
    name: 'Alex Rivers',
    handle: '@alex_rivers',
    code: 'ALEX20',
    type: 'Influencer',
    totalSales: 4500,
    conversions: 124,
    clicks: 1850,
    commissionEarned: 450,
  }

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-500 text-black">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            className="rounded-full h-10 w-10 p-0 text-gray-500 hover:text-gray-900"
            onClick={() => navigate('/admin/affiliates')}
          >
            <ArrowLeft size={20} />
          </Button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{affiliate.name}</h1>
              <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-[10px] font-bold uppercase tracking-wider">
                {affiliate.type}
              </span>
            </div>
            <p className="text-sm text-gray-500 flex items-center gap-1">
              Performance Report for{' '}
              <code className="text-gray-900 font-bold">{affiliate.code}</code>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="h-10 border-gray-200 text-xs font-bold uppercase tracking-wider rounded-xl"
          >
            <Download size={14} className="mr-2" />
            Export CSV
          </Button>
          <Button className="h-10 bg-gray-900 hover:bg-black text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-lg">
            <Calendar size={14} className="mr-2" />
            Last 30 Days
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Total Sales',
            value: `$${affiliate.totalSales.toLocaleString()}`,
            icon: ShoppingBag,
            trend: '+12.5%',
            color: 'green',
          },
          {
            label: 'Conversions',
            value: affiliate.conversions,
            icon: TrendingUp,
            trend: '+5.2%',
            color: 'blue',
          },
          {
            label: 'Total Clicks',
            value: affiliate.clicks.toLocaleString(),
            icon: Users,
            trend: '+18.1%',
            color: 'purple',
          },
          {
            label: 'Commission',
            value: `$${affiliate.commissionEarned}`,
            icon: BarChart3,
            trend: '+12.5%',
            color: 'amber',
          },
        ].map((stat, idx) => (
          <Card key={idx} className="border-gray-100 shadow-sm rounded-2xl overflow-hidden">
            <CardContent className="p-5">
              <div className="flex justify-between items-start mb-1">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  {stat.label}
                </p>
                <stat.icon size={14} className="text-gray-400" />
              </div>
              <div className="flex items-baseline gap-2">
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className={`text-[10px] font-bold text-${stat.color}-600`}>{stat.trend}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance Chart Placeholder */}
        <Card className="lg:col-span-2 border-gray-100 shadow-sm rounded-2xl overflow-hidden">
          <CardHeader className="border-b border-gray-50 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-bold uppercase tracking-wider text-gray-500">
              Sales Velocity
            </CardTitle>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <Filter size={14} />
            </Button>
          </CardHeader>
          <CardContent className="p-0 flex items-center justify-center min-h-[300px] bg-gray-50/30">
            <div className="text-center space-y-2">
              <BarChart3 size={48} className="text-gray-200 mx-auto" />
              <p className="text-sm font-bold text-gray-400">Sales chart will be rendered here</p>
            </div>
          </CardContent>
        </Card>

        {/* Recent Conversions */}
        <Card className="border-gray-100 shadow-sm rounded-2xl overflow-hidden">
          <CardHeader className="border-b border-gray-50">
            <CardTitle className="text-sm font-bold uppercase tracking-wider text-gray-500">
              Recent Conversions
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-50">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="p-4 flex items-center justify-between hover:bg-gray-50/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">
                      #{1020 + i}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-900">Custom Order</p>
                      <p className="text-[10px] text-gray-400">2 hours ago</p>
                    </div>
                  </div>
                  <p className="text-xs font-bold text-green-600">+$24.50</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
