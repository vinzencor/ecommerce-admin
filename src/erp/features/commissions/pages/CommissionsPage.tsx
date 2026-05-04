import { useCommissions, useCommissionStats, usePayoutCommission } from '../hooks/useCommissions'
import CommissionTable from '../components/CommissionTable'
import CommissionStatsView from '../components/CommissionStats'
import CommissionRatesModal from '../components/CommissionRatesModal'
import { Skeleton } from '@/components/ui/skeleton'
import { HandCoins } from 'lucide-react'
import { toast } from 'sonner'
import { useState } from 'react'

export default function CommissionsPage() {
  const { data: commissions, isLoading: commissionsLoading } = useCommissions()
  const { data: stats, isLoading: statsLoading } = useCommissionStats()
  const payoutMutation = usePayoutCommission()
  const [processingId, setProcessingId] = useState<string | null>(null)

  const handleMarkPaid = async (id: string) => {
    setProcessingId(id)
    try {
      await payoutMutation.mutateAsync(id)
      toast.success('Commission marked as paid successfully')
    } catch {
      toast.error('Failed to process payout')
    } finally {
      setProcessingId(null)
    }
  }

  const isLoading = commissionsLoading || statsLoading

  if (isLoading) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <Skeleton className="h-10 w-64 rounded-xl" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-3xl" />
          ))}
        </div>
        <Skeleton className="h-[600px] w-full rounded-3xl" />
      </div>
    )
  }

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 flex items-center justify-center shadow-lg shadow-amber-200">
              <HandCoins className="text-white" size={20} />
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              Vendor Commissions
            </h1>
          </div>
          <p className="text-sm text-slate-500 font-medium ml-13">
            Manage marketplace fees, ERP revenue cuts, and vendor payouts
          </p>
        </div>

        <div className="flex items-center gap-3">
          <CommissionRatesModal />
        </div>
      </div>

      {/* Summary Section */}
      {stats && <CommissionStatsView stats={stats} />}

      {/* Transactions List */}
      <div className="space-y-6">
        <h3 className="text-lg font-black text-slate-900 tracking-tight">
          Pending & Recent Payouts
        </h3>
        {commissions && (
          <CommissionTable
            records={commissions}
            onMarkPaid={handleMarkPaid}
            isProcessingId={processingId}
          />
        )}
      </div>
    </div>
  )
}
