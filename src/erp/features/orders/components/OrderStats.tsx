import { Card } from '@/components/ui/card'
import { PackageOpen, Clock, Truck, ShieldAlert } from 'lucide-react'
import { type OrderStats } from '../api/orders.api'

interface OrderStatsProps {
  stats: OrderStats
}

export default function OrderStatsView({ stats }: OrderStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card className="p-6 rounded-3xl border-slate-100 bg-white shadow-sm flex items-center gap-5 group hover:border-indigo-100 transition-all duration-300">
        <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
          <PackageOpen size={28} strokeWidth={2.5} />
        </div>
        <div>
          <p className="text-[11px] font-black uppercase tracking-widest text-slate-400">
            Total Orders
          </p>
          <h3 className="text-2xl font-black text-slate-900">
            {stats.totalOrders.toLocaleString()}
          </h3>
        </div>
      </Card>

      <Card className="p-6 rounded-3xl border-slate-100 bg-white shadow-sm flex items-center gap-5 group hover:border-amber-100 transition-all duration-300">
        <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600 group-hover:scale-110 transition-transform">
          <Clock size={28} strokeWidth={2.5} />
        </div>
        <div>
          <p className="text-[11px] font-black uppercase tracking-widest text-slate-400">
            Pending Fulfillment
          </p>
          <h3 className="text-2xl font-black text-slate-900">
            {stats.pendingFulfillment.toLocaleString()}
          </h3>
        </div>
      </Card>

      <Card className="p-6 rounded-3xl border-slate-100 bg-white shadow-sm flex items-center gap-5 group hover:border-emerald-100 transition-all duration-300">
        <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
          <Truck size={28} strokeWidth={2.5} />
        </div>
        <div>
          <p className="text-[11px] font-black uppercase tracking-widest text-slate-400">
            Delivered (30d)
          </p>
          <h3 className="text-2xl font-black text-slate-900">
            {stats.delivered30d.toLocaleString()}
          </h3>
        </div>
      </Card>

      <Card className="p-6 rounded-3xl border-slate-100 bg-white shadow-sm flex items-center gap-5 group hover:border-rose-100 transition-all duration-300">
        <div className="w-14 h-14 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-600 group-hover:scale-110 transition-transform">
          <ShieldAlert size={28} strokeWidth={2.5} />
        </div>
        <div>
          <p className="text-[11px] font-black uppercase tracking-widest text-rose-400">
            Return Requests
          </p>
          <h3 className="text-2xl font-black text-slate-900">
            {stats.returnRequests.toLocaleString()}
          </h3>
        </div>
      </Card>
    </div>
  )
}
