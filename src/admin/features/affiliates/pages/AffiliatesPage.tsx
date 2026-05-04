import { useState, useEffect } from 'react'
import { Users, UserPlus, Star, BarChart3, Search, RotateCcw, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useNavigate } from 'react-router-dom'

interface Affiliate {
  id: string
  name: string
  handle: string
  type: 'Influencer' | 'Actor' | 'Athlete' | 'Blogger' | 'YouTuber'
  couponCode: string
  status: 'active' | 'inactive' | 'pending'
  totalSales: number
  commission: string
  joinedAt: string
}

const DUMMY_AFFILIATES: Affiliate[] = [
  {
    id: '1',
    name: 'Alex Rivers',
    handle: '@alex_rivers',
    type: 'Influencer',
    couponCode: 'ALEX20',
    status: 'active',
    totalSales: 4500,
    commission: '10%',
    joinedAt: 'Jan 12, 2024',
  },
  {
    id: '2',
    name: 'Sarah Jenkins',
    handle: '@sarahstyle',
    type: 'Blogger',
    couponCode: 'SARAH15',
    status: 'active',
    totalSales: 2800,
    commission: '8%',
    joinedAt: 'Feb 05, 2024',
  },
  {
    id: '3',
    name: 'Marcus Chen',
    handle: '@marcus_fit',
    type: 'Athlete',
    couponCode: 'MARCUS10',
    status: 'pending',
    totalSales: 0,
    commission: '5%',
    joinedAt: 'Mar 15, 2024',
  },
  {
    id: '4',
    name: 'Elena Gilbert',
    handle: '@elena_acts',
    type: 'Actor',
    couponCode: 'ELENA25',
    status: 'inactive',
    totalSales: 15600,
    commission: '15%',
    joinedAt: 'Dec 20, 2023',
  },
]

export default function AffiliatesPage() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [affiliates] = useState<Affiliate[]>(() => {
    const stored = localStorage.getItem('affiliates')
    if (stored) {
      try {
        return JSON.parse(stored)
      } catch (err) {
        console.error('Error parsing affiliates from localStorage:', err)
        return DUMMY_AFFILIATES
      }
    }
    return DUMMY_AFFILIATES
  })

  useEffect(() => {
    // Only set default if nothing exists in storage
    if (!localStorage.getItem('affiliates')) {
      localStorage.setItem('affiliates', JSON.stringify(DUMMY_AFFILIATES))
    }
  }, [])

  const filteredAffiliates = affiliates.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.couponCode.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = typeFilter === 'all' || item.type === typeFilter
    return matchesSearch && matchesType
  })

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gray-900 rounded-2xl shadow-lg shadow-gray-200">
            <Users className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Affiliate Marketing</h1>
            <p className="text-gray-500 font-medium">
              Manage influencers and track promotional performance
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="h-12 border-gray-200 hover:bg-gray-50 text-gray-700 font-bold rounded-xl"
          >
            <BarChart3 size={18} className="mr-2" />
            Performance Reports
          </Button>
          <Button
            onClick={() => navigate('/admin/affiliates/add')}
            className="h-12 px-6 bg-gray-900 hover:bg-black text-white font-bold rounded-xl shadow-[0_8px_20px_rgba(0,0,0,0.1)] transition-all active:scale-[0.98]"
          >
            <UserPlus size={18} className="mr-2" />
            Recruit Affiliate
          </Button>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Affiliates', value: '48', icon: Users, color: 'blue' },
          { label: 'Active Codes', value: '32', icon: Star, color: 'amber' },
          { label: 'Total Revenue', value: '$124,500', icon: BarChart3, color: 'green' },
          { label: 'Avg Commission', value: '12%', icon: BarChart3, color: 'purple' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                {stat.label}
              </p>
              <stat.icon size={16} className={`text-${stat.color}-500`} />
            </div>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-wrap items-center gap-4">
        <div className="flex-1 min-w-[300px] relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <Input
            placeholder="Search by name or coupon code..."
            className="pl-10 h-10 border-gray-200 rounded-xl focus:ring-gray-900"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          className="h-10 px-4 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-gray-900"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="all">All Types</option>
          <option value="Influencer">Influencer</option>
          <option value="Actor">Actor</option>
          <option value="Athlete">Athlete</option>
          <option value="Blogger">Blogger</option>
          <option value="YouTuber">YouTuber</option>
        </select>

        <Button
          variant="ghost"
          className="text-gray-500 hover:text-gray-900"
          onClick={() => {
            setSearchTerm('')
            setTypeFilter('all')
          }}
        >
          <RotateCcw size={16} className="mr-2" />
          Reset
        </Button>
      </div>

      {/* Affiliates List */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden text-black ">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Affiliate
                </th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Coupon Code
                </th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Total Sales
                </th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredAffiliates.map((affiliate) => (
                <tr key={affiliate.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-600">
                        {affiliate.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{affiliate.name}</p>
                        <p className="text-xs text-gray-500">{affiliate.handle}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-bold uppercase tracking-wide">
                      {affiliate.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <code className="px-2 py-1 bg-blue-50 text-blue-700 rounded-md font-mono font-bold text-sm">
                      {affiliate.couponCode}
                    </code>
                  </td>
                  <td className="px-6 py-4 font-bold text-gray-900">
                    ${affiliate.totalSales.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        affiliate.status === 'active'
                          ? 'bg-green-100 text-green-700'
                          : affiliate.status === 'pending'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {affiliate.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gray-400 hover:text-gray-900 h-8 w-8 p-0"
                      onClick={() => navigate(`/admin/affiliates/inflow/${affiliate.id}`)}
                    >
                      <ExternalLink size={16} />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
