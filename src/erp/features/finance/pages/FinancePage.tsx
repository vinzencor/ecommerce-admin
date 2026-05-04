import { useFinanceStats, useFinanceSnapshots } from '../hooks/useFinance'
import { useLedgerEntries } from '../../ledger/hooks/useLedger'
import FinanceKPIs from '../components/FinanceKPIs'
import RevenueChart from '../components/RevenueChart'
import LedgerTable from '../../ledger/components/LedgerTable'
import { Skeleton } from '@/components/ui/skeleton'
import { Card } from '@/components/ui/card'
import { BarChart3, Download, RefreshCcw, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function FinancePage() {
  const { data: stats, isLoading: statsLoading } = useFinanceStats()
  const { data: entries, isLoading: ledgerLoading } = useLedgerEntries()
  const { data: snapshots, isLoading: snapshotsLoading } = useFinanceSnapshots()

  const isLoading = statsLoading || ledgerLoading || snapshotsLoading

  if (isLoading) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex items-center justify-between">
          <Skeleton className="h-10 w-64 rounded-xl" />
          <Skeleton className="h-10 w-32 rounded-xl" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-3xl" />
          ))}
        </div>
        <Skeleton className="h-112.5 rounded-3xl" />
        <Skeleton className="h-150 rounded-3xl" />
      </div>
    )
  }

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-2xl bg-gray-900 flex items-center justify-center shadow-lg shadow-gray-200">
              <BarChart3 className="text-white" size={20} />
            </div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Finance Overview</h1>
          </div>
          <p className="text-sm text-gray-500 font-medium ml-13">
            Real-time financial snapshots and auditable ledger tracking
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="h-12 px-5 rounded-2xl border-gray-100 bg-white shadow-sm font-bold text-gray-600 hover:text-gray-900 transition-all flex items-center gap-2"
          >
            <Calendar size={18} />
            Mar 2024
          </Button>
          <Button
            variant="outline"
            className="h-12 px-5 rounded-2xl border-gray-100 bg-white shadow-sm font-bold text-gray-600 hover:text-gray-900 transition-all flex items-center gap-2"
          >
            <Download size={18} />
            Export Report
          </Button>
          <Button
            className="h-12 px-6 rounded-2xl bg-gray-900 hover:bg-black text-white shadow-xl shadow-gray-200 transition-all flex items-center gap-2 font-bold"
            onClick={() => window.location.reload()}
          >
            <RefreshCcw size={18} />
            Refresh
          </Button>
        </div>
      </div>

      {/* KPI Section */}
      {stats && <FinanceKPIs stats={stats} />}

      {/* Charts Section */}
      {snapshots && stats && <RevenueChart snapshots={snapshots} stats={stats} />}

      {/* Ledger Section */}
      {entries && <LedgerTable entries={entries} />}

      {/* Footer Info */}
      <Card className="p-6 rounded-3xl bg-gray-900 border-none shadow-2xl shadow-gray-200 overflow-hidden relative group">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h4 className="text-lg font-black text-white">ERP-Grade Financial Auditing</h4>
            <p className="text-sm text-gray-400 max-w-xl">
              This module uses immutable ledger entries to ensure historical accuracy. All
              calculations are derived from transactional snapshots for enterprise-level
              reliability.
            </p>
          </div>
          <Button className="h-12 px-8 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold border border-white/10 transition-all">
            View Audit Log
          </Button>
        </div>

        {/* Animated background flare */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full group-hover:translate-x-10 transition-transform duration-1000" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/10 blur-[80px] rounded-full group-hover:-translate-x-10 transition-transform duration-1000" />
      </Card>
    </div>
  )
}
