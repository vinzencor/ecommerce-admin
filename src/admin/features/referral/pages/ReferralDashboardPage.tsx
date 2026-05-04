import { useState } from 'react'
import { Share2 } from 'lucide-react'
import ReferralStats from '../components/ReferralStats'
import ReferralTable from '../components/ReferralTable'
import ReferralFilter from '../components/ReferralFilter'
import { useNavigate } from 'react-router-dom'

// Let me check button import path
// import { Button } from '@/components/ui/button'

export default function ReferralDashboardPage() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Share2 className="text-blue-600" size={32} />
            Refer & Earn
          </h1>
          <p className="text-gray-500 mt-1">
            Manage your customer referral program and track rewards.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/admin/referrals/settings')}
            className="px-6 py-2.5 bg-white border border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-all shadow-sm"
          >
            Settings
          </button>
        </div>
      </div>
      <ReferralFilter
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        onReset={() => {
          setSearchTerm('')
          setStatusFilter('all')
        }}
      />
      {/* Stats Section */}
      <ReferralStats />

      {/* Filter Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-xl font-bold text-gray-900">Referral Activity</h2>
        </div>

        <ReferralTable searchTerm={searchTerm} statusFilter={statusFilter} />
      </div>
    </div>
  )
}
