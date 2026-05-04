import { Card } from '@/components/ui/card'
import { ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react'
import { cn } from '@/lib/utils'
import { type ReportData } from '../api/reports.api'

interface ReportStatsCardProps {
  summaryItem: ReportData['summary'][number]
}

export default function ReportStatsCard({ summaryItem }: ReportStatsCardProps) {
  const { label, value, trend } = summaryItem

  return (
    <Card className="p-6 rounded-3xl border-slate-100 bg-white shadow-sm flex flex-col gap-4 group hover:shadow-md transition-all duration-300">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-black uppercase tracking-widest text-slate-400">{label}</p>
        <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:scale-110 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">
          <Activity size={16} strokeWidth={2.5} />
        </div>
      </div>

      <div>
        <h3 className="text-3xl font-black text-slate-900 tracking-tight">{value}</h3>
        {trend !== undefined && (
          <div className="flex items-center gap-1.5 mt-2">
            <span
              className={cn(
                'flex items-center text-xs font-bold px-1.5 py-0.5 rounded-md',
                trend >= 0 ? 'text-emerald-700 bg-emerald-50' : 'text-rose-700 bg-rose-50'
              )}
            >
              {trend >= 0 ? (
                <ArrowUpRight size={14} className="mr-0.5" />
              ) : (
                <ArrowDownRight size={14} className="mr-0.5" />
              )}
              {Math.abs(trend)}%
            </span>
            <span className="text-xs text-slate-500 font-medium tracking-tight">
              vs last period
            </span>
          </div>
        )}
      </div>
    </Card>
  )
}
