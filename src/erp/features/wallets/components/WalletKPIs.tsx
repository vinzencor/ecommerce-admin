import { Card } from '@/components/ui/card'
import { Landmark, ArrowDownToLine, CheckCircle2, Store } from 'lucide-react'
import { type WalletPlatformStats } from '../api/wallets.api'

interface WalletKPIsProps {
  stats: WalletPlatformStats
}

export default function WalletKPIs({ stats }: WalletKPIsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card className="p-6 rounded-3xl border-slate-100 bg-white shadow-sm flex items-center gap-5 group hover:border-rose-100 transition-all duration-300">
        <div className="w-14 h-14 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-600 group-hover:scale-110 transition-transform">
          <Landmark size={28} strokeWidth={2.5} />
        </div>
        <div>
          <p className="text-[11px] font-black uppercase tracking-widest text-slate-400">
            Total Liability
          </p>
          <h3 className="text-2xl font-black text-slate-900">
            ₹{stats.totalPlatformLiability.toLocaleString('en-IN')}
          </h3>
        </div>
      </Card>

      <Card className="p-6 rounded-3xl border-slate-100 bg-white shadow-sm flex items-center gap-5 group hover:border-amber-100 transition-all duration-300">
        <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600 group-hover:scale-110 transition-transform">
          <ArrowDownToLine size={28} strokeWidth={2.5} />
        </div>
        <div>
          <p className="text-[11px] font-black uppercase tracking-widest text-slate-400">
            Pending Withdrawals
          </p>
          <h3 className="text-2xl font-black text-slate-900">
            ₹{stats.totalPendingWithdrawals.toLocaleString('en-IN')}
          </h3>
        </div>
      </Card>

      <Card className="p-6 rounded-3xl border-slate-100 bg-white shadow-sm flex items-center gap-5 group hover:border-emerald-100 transition-all duration-300">
        <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
          <CheckCircle2 size={28} strokeWidth={2.5} />
        </div>
        <div>
          <p className="text-[11px] font-black uppercase tracking-widest text-slate-400">
            Settled Amount
          </p>
          <h3 className="text-2xl font-black text-slate-900">
            ₹{stats.totalSettledAmount.toLocaleString('en-IN')}
          </h3>
        </div>
      </Card>

      <Card className="p-6 rounded-3xl border-slate-100 bg-slate-900 shadow-xl flex items-center gap-5 group relative overflow-hidden transition-all duration-300">
        <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-white z-10 group-hover:scale-110 transition-transform">
          <Store size={28} strokeWidth={2.5} />
        </div>
        <div className="z-10">
          <p className="text-[11px] font-black uppercase tracking-widest text-white/50">
            Active Wallets
          </p>
          <h3 className="text-2xl font-black text-white">{stats.activeWalletsCount}</h3>
        </div>
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full" />
      </Card>
    </div>
  )
}
