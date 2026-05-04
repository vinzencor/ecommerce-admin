import { useRefunds, useRefundStats, useProcessRefund } from '../hooks/useRefunds'
import RefundKPIs from '../components/RefundKPIs'
import RefundsTable from '../components/RefundsTable'
import { Skeleton } from '@/components/ui/skeleton'
import { Undo2 } from 'lucide-react'
import { toast } from 'sonner'

export default function RefundsDashboard() {
  const { data: refunds, isLoading: refundsLoading } = useRefunds()
  const { data: stats, isLoading: statsLoading } = useRefundStats()
  const processMutation = useProcessRefund()

  const handleProcess = async (id: string, action: 'APPROVE' | 'REJECT') => {
    try {
      await processMutation.mutateAsync({ requestId: id, action })
      toast.success(`Refund request ${action.toLowerCase()}ed successfully.`)
    } catch {
      toast.error('Failed to process refund request')
    }
  }

  const isLoading = refundsLoading || statsLoading

  if (isLoading) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <Skeleton className="h-10 w-64 rounded-xl" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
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
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-200">
              <Undo2 className="text-white" size={20} />
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Returns & Refunds</h1>
          </div>
          <p className="text-sm text-slate-500 font-medium ml-13">
            Manage customer return claims and process financial adjustments
          </p>
        </div>
      </div>

      {/* Overview KPIs */}
      {stats && <RefundKPIs stats={stats} />}

      {/* Main Table */}
      <div className="space-y-6">
        <h3 className="text-lg font-black text-slate-900 tracking-tight">Active Return Requests</h3>
        {refunds && (
          <div className="rounded-3xl overflow-hidden shadow-sm">
            <RefundsTable requests={refunds} onProcess={handleProcess} />
          </div>
        )}
      </div>
    </div>
  )
}
