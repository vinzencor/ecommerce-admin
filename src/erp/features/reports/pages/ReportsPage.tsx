import ReportConfigurator from '../components/ReportConfigurator'
import ReportStatsCard from '../components/ReportStatsCard'
import ReportPreviewTable from '../components/ReportPreviewTable'
import { useGenerateReport } from '../hooks/useReports'
import { FileStack } from 'lucide-react'
import { toast } from 'sonner'
import { type ReportConfig } from '../api/reports.api'

export default function ReportsPage() {
  const generateMutation = useGenerateReport()

  const handleGenerate = async (config: ReportConfig) => {
    try {
      await generateMutation.mutateAsync(config)
      toast.success(`${config.type.replace('_', ' ')} report generated successfully!`)
    } catch {
      toast.error('Failed to generate report')
    }
  }

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-200">
              <FileStack className="text-white" size={20} />
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Financial Reports</h1>
          </div>
          <p className="text-sm text-slate-500 font-medium ml-13">
            Generate, analyze, and export comprehensive enterprise data sets
          </p>
        </div>
      </div>

      {/* Configurator */}
      <ReportConfigurator onGenerate={handleGenerate} isGenerating={generateMutation.isPending} />

      {/* Generated Report View */}
      {generateMutation.data && (
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Report Summary</h3>
            <div className="h-px flex-1 bg-slate-100 ml-4 rounded-full" />
          </div>

          {/* Stats Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {generateMutation.data.summary.map((stat, i) => (
              <div
                key={i}
                className="animate-in zoom-in-95 fade-in slide-in-from-bottom-2"
                style={{ animationDelay: `${i * 100}ms`, animationFillMode: 'both' }}
              >
                <ReportStatsCard summaryItem={stat} />
              </div>
            ))}
          </div>

          {/* Table Preview */}
          <ReportPreviewTable data={generateMutation.data} />
        </div>
      )}
    </div>
  )
}
