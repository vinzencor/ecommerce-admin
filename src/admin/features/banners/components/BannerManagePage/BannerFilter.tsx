import { Search, Filter, Calendar, RotateCcw } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface BannerFilterProps {
  searchTerm: string
  onSearchChange: (value: string) => void
  statusFilter: string
  onStatusChange: (value: string) => void
  startDate: string
  onStartDateChange: (value: string) => void
  endDate: string
  onEndDateChange: (value: string) => void
  onReset: () => void
}

export default function BannerFilter({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  startDate,
  onStartDateChange,
  endDate,
  onEndDateChange,
  onReset,
}: BannerFilterProps) {
  return (
    <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] flex flex-wrap gap-4 items-center mb-8">
      <div className="relative flex-1 max-w-md group">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors">
          <Search size={18} />
        </div>
        <Input
          placeholder="Search banner by title..."
          className="pl-12 h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all shadow-none font-medium"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="w-full md:w-48">
        <Select value={statusFilter} onValueChange={onStatusChange}>
          <SelectTrigger className="h-12 w-full min-h-12 rounded-xl bg-gray-50/50 border-gray-100 font-medium">
            <div className="flex items-center gap-2">
              <Filter size={16} className="text-gray-400" />
              <SelectValue placeholder="All Status" />
            </div>
          </SelectTrigger>
          <SelectContent className="rounded-xl border-gray-100 shadow-xl">
            <SelectItem value="all" className="rounded-lg">
              All Status
            </SelectItem>
            <SelectItem value="true" className="rounded-lg">
              Active
            </SelectItem>
            <SelectItem value="false" className="rounded-lg">
              Inactive
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-3">
        {/* Date Range Filter */}
        <div className="flex items-center gap-1 bg-gray-50/50 border border-gray-100 rounded-xl px-3 h-12 shadow-sm shrink-0">
          <Calendar size={14} className="text-gray-400 mr-1" />
          <input
            type="date"
            value={startDate}
            onChange={(e) => onStartDateChange(e.target.value)}
            className="bg-transparent border-none text-gray-600 font-semibold text-xs focus:outline-none focus:ring-0 w-[95px] p-0"
            title="Start Date"
          />
          <span className="text-gray-300 font-medium">-</span>
          <input
            type="date"
            value={endDate}
            onChange={(e) => onEndDateChange(e.target.value)}
            className="bg-transparent border-none text-gray-600 font-semibold text-xs focus:outline-none focus:ring-0 w-[95px] p-0"
            title="End Date"
          />
        </div>
      </div>

      <Button
        variant="ghost"
        onClick={onReset}
        className="h-12 px-4 rounded-xl text-gray-500 hover:text-red-500 hover:bg-red-50 transition-all font-semibold gap-2 ml-auto"
      >
        <RotateCcw size={16} />
        Reset
      </Button>
    </div>
  )
}
