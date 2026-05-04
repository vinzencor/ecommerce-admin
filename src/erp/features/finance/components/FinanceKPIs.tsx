import {
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  TrendingUp,
  CreditCard,
  Wallet,
} from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { type FinanceStats } from '../api/finance.api'

interface KPIProps {
  stats: FinanceStats
}

export default function FinanceKPIs({ stats }: KPIProps) {
  const kpis = [
    {
      label: 'Total Revenue',
      value: stats.totalRevenue,
      trend: stats.revenueTrend,
      icon: DollarSign,
      color: 'blue',
    },
    {
      label: 'Net Profit',
      value: stats.netProfit,
      trend: stats.profitTrend,
      icon: TrendingUp,
      color: 'green',
    },
    {
      label: 'Total COGS',
      value: stats.totalCOGS,
      icon: CreditCard,
      color: 'amber',
    },
    {
      label: 'Total Expenses',
      value: stats.totalExpenses,
      icon: Wallet,
      color: 'red',
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {kpis.map((kpi) => (
        <Card
          key={kpi.label}
          className="relative p-6 rounded-3xl border-gray-100 shadow-sm hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-500 overflow-hidden group"
        >
          <div className="flex items-center justify-between">
            <div
              className={cn(
                'w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 shadow-lg',
                kpi.color === 'blue' && 'bg-blue-500 shadow-blue-100 text-white',
                kpi.color === 'green' && 'bg-emerald-500 shadow-emerald-100 text-white',
                kpi.color === 'amber' && 'bg-amber-500 shadow-amber-100 text-white',
                kpi.color === 'red' && 'bg-rose-500 shadow-rose-100 text-white'
              )}
            >
              <kpi.icon size={24} />
            </div>
            {kpi.trend !== undefined && (
              <div
                className={cn(
                  'flex items-center gap-1 px-2 py-1 rounded-full text-xs font-black tracking-tight',
                  kpi.trend >= 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                )}
              >
                {kpi.trend >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {Math.abs(kpi.trend)}%
              </div>
            )}
          </div>

          <div className="mt-6">
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
              {kpi.label}
            </p>
            <h3 className="text-2xl font-black text-gray-900 mt-1">
              ₹{kpi.value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </h3>
          </div>

          {/* Background Decoration */}
          <div
            className={cn(
              'absolute -right-4 -bottom-4 w-24 h-24 rounded-full opacity-5 transition-transform duration-700 group-hover:scale-150',
              kpi.color === 'blue' && 'bg-blue-500',
              kpi.color === 'green' && 'bg-emerald-500',
              kpi.color === 'amber' && 'bg-amber-500',
              kpi.color === 'red' && 'bg-rose-500'
            )}
          />
        </Card>
      ))}
    </div>
  )
}
