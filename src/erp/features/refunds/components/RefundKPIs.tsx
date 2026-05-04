import { Card } from '@/components/ui/card'
import { Undo2, CheckCircle2, XCircle } from 'lucide-react'
import { type RefundStats } from '../api/refunds.api'

interface RefundKPIsProps {
  stats: RefundStats
}

export default function RefundKPIs({ stats }: RefundKPIsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="p-6 rounded-3xl border-slate-100 bg-white shadow-sm flex items-center gap-5 group hover:border-amber-100 transition-all duration-300">
        <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600 group-hover:scale-110 transition-transform">
          <Undo2 size={28} strokeWidth={2.5} />
        </div>
        <div>
          <p className="text-[11px] font-black uppercase tracking-widest text-slate-400">
            Pending Exposure
          </p>
          <h3 className="text-2xl font-black text-slate-900">
            ₹{stats.totalPendingRefunds.toLocaleString('en-IN')}
          </h3>
        </div>
      </Card>

      <Card className="p-6 rounded-3xl border-slate-100 bg-white shadow-sm flex items-center gap-5 group hover:border-emerald-100 transition-all duration-300">
        <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
          <CheckCircle2 size={28} strokeWidth={2.5} />
        </div>
        <div>
          <p className="text-[11px] font-black uppercase tracking-widest text-slate-400">
            Total Refunded
          </p>
          <h3 className="text-2xl font-black text-slate-900">
            ₹{stats.totalRefundedAmount.toLocaleString('en-IN')}
          </h3>
        </div>
      </Card>

      <Card className="p-6 rounded-3xl border-slate-100 bg-white shadow-sm flex items-center gap-5 group hover:border-rose-100 transition-all duration-300">
        <div className="w-14 h-14 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-600 group-hover:scale-110 transition-transform">
          <XCircle size={28} strokeWidth={2.5} />
        </div>
        <div>
          <p className="text-[11px] font-black uppercase tracking-widest text-slate-400">
            Rejected Returns
          </p>
          <h3 className="text-2xl font-black text-slate-900">{stats.rejectedRefundsCount}</h3>
        </div>
      </Card>
    </div>
  )
}
