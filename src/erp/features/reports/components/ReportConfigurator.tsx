import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Loader2, FileBarChart, CalendarDays } from 'lucide-react'
import { type ReportConfig, type ReportType } from '../api/reports.api'
import { useState } from 'react'

interface ReportConfiguratorProps {
  onGenerate: (config: ReportConfig) => void
  isGenerating: boolean
}

export default function ReportConfigurator({ onGenerate, isGenerating }: ReportConfiguratorProps) {
  const [type, setType] = useState<ReportType>('SALES')
  const [format, setFormat] = useState<'PDF' | 'CSV' | 'EXCEL'>('PDF')
  const [dateRange, setDateRange] = useState('CURRENT_MONTH')

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulated date mapping based on selection
    const config: ReportConfig = {
      type,
      format,
      startDate: new Date().toISOString(),
      endDate: new Date().toISOString(),
    }
    onGenerate(config)
  }

  return (
    <Card className="p-8 rounded-3xl border-slate-100 bg-white shadow-sm relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-bl-[100px] -z-10 transition-transform duration-500 hover:scale-110" />

      <div className="mb-8">
        <h2 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-3">
          <FileBarChart className="text-indigo-600" size={24} />
          Report Configuration
        </h2>
        <p className="text-sm text-slate-500 font-medium mt-1">
          Select parameters to generate custom analytical exports.
        </p>
      </div>

      <form onSubmit={handleGenerate} className="space-y-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-3">
            <Label className="text-[11px] font-black uppercase tracking-widest text-slate-400">
              Report Type
            </Label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as ReportType)}
              className="w-full h-12 px-4 rounded-xl border border-slate-100 bg-slate-50 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-100 appearance-none"
            >
              <option value="SALES">Sales Summary</option>
              <option value="EXPENSE">Expense Breakdown</option>
              <option value="PROFIT_LOSS">Profit & Loss (P&L)</option>
            </select>
          </div>

          <div className="space-y-3">
            <Label className="text-[11px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
              <CalendarDays size={14} /> Date Range
            </Label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-full h-12 px-4 rounded-xl border border-slate-100 bg-slate-50 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-100 appearance-none"
            >
              <option value="TODAY">Today</option>
              <option value="THIS_WEEK">This Week</option>
              <option value="CURRENT_MONTH">Current Month</option>
              <option value="PREVIOUS_MONTH">Previous Month</option>
              <option value="Q1">Q1 (Jan - Mar)</option>
              <option value="YTD">Year to Date (YTD)</option>
            </select>
          </div>

          <div className="space-y-3">
            <Label className="text-[11px] font-black uppercase tracking-widest text-slate-400">
              Export Format
            </Label>
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value as 'PDF' | 'CSV' | 'EXCEL')}
              className="w-full h-12 px-4 rounded-xl border border-slate-100 bg-slate-50 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-100 appearance-none"
            >
              <option value="PDF">PDF Document (.pdf)</option>
              <option value="CSV">Comma Separated (.csv)</option>
              <option value="EXCEL">MS Excel (.xlsx)</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <Button
            type="submit"
            disabled={isGenerating}
            className="h-12 px-8 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-sm tracking-wide transition-all shadow-xl shadow-indigo-100"
          >
            {isGenerating ? (
              <span className="flex items-center gap-2">
                <Loader2 size={18} className="animate-spin" /> Generating...
              </span>
            ) : (
              'Generate Report'
            )}
          </Button>
        </div>
      </form>
    </Card>
  )
}
