import { Search, Calendar, RotateCcw } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface AuditLogFilterProps {
  searchTerm: string
  onSearchChange: (val: string) => void
  startDate: string
  onStartDateChange: (val: string) => void
  endDate: string
  onEndDateChange: (val: string) => void
  onReset: () => void
}

export default function AuditLogFilter({
  searchTerm,
  onSearchChange,
  startDate,
  onStartDateChange,
  endDate,
  onEndDateChange,
  onReset,
}: AuditLogFilterProps) {
  return (
    <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex flex-col lg:flex-row lg:items-center gap-6">
      <div className="relative flex-1 group">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-all duration-300"
          size={18}
        />
        <Input
          placeholder="Search action, entity or admin ID..."
          className="pl-12 h-11 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all shadow-none font-medium text-sm"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 bg-gray-50/80 border border-gray-100 rounded-xl px-3 h-11 shadow-sm shrink-0">
          <Calendar size={14} className="text-gray-400 mr-1" />
          <input
            type="date"
            value={startDate}
            onChange={(e) => onStartDateChange(e.target.value)}
            className="bg-transparent border-none text-gray-600 font-semibold text-xs focus:outline-none focus:ring-0 w-[95px] p-0 underline decoration-dotted decoration-gray-300"
            title="Start Date"
          />
          <span className="text-gray-300 font-medium">-</span>
          <input
            type="date"
            value={endDate}
            onChange={(e) => onEndDateChange(e.target.value)}
            className="bg-transparent border-none text-gray-600 font-semibold text-xs focus:outline-none focus:ring-0 w-[95px] p-0 underline decoration-dotted decoration-gray-300"
            title="End Date"
          />
        </div>

        <Button
          variant="ghost"
          onClick={onReset}
          className="h-11 px-4 rounded-xl text-gray-500 hover:text-red-500 hover:bg-red-50 transition-all font-semibold gap-2 border border-transparent hover:border-red-100"
        >
          <RotateCcw size={16} />
          Reset
        </Button>
      </div>
    </div>
  )
}
