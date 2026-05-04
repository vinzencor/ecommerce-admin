import { Search, Filter, RotateCcw, Calendar } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface ExpiryFilterProps {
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

export default function ExpiryFilter({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  startDate,
  onStartDateChange,
  endDate,
  onEndDateChange,
  onReset,
}: ExpiryFilterProps) {
  return (
    <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] flex flex-wrap gap-4 items-center mb-8 animate-in slide-in-from-top-4 duration-500">
      <div className="relative flex-1 max-w-md group">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors">
          <Search size={18} />
        </div>
        <Input
          placeholder="Search product name or SKU..."
          className="pl-12 h-12 rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all shadow-none font-medium text-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500/10"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1 bg-gray-50/50 border border-gray-100 rounded-2xl px-4 h-12 shadow-sm shrink-0">
          <Calendar size={14} className="text-gray-400 mr-1" />
          <input
            type="date"
            value={startDate}
            onChange={(e) => onStartDateChange(e.target.value)}
            className="bg-transparent border-none text-gray-600 font-bold text-xs focus:outline-none focus:ring-0 w-[100px] p-0 cursor-pointer"
            title="From Expiry Date"
          />
          <span className="text-gray-300 font-medium">-</span>
          <input
            type="date"
            value={endDate}
            onChange={(e) => onEndDateChange(e.target.value)}
            className="bg-transparent border-none text-gray-600 font-bold text-xs focus:outline-none focus:ring-0 w-[100px] p-0 cursor-pointer"
            title="To Expiry Date"
          />
        </div>
      </div>

      <div className="w-full md:w-56">
        <Select value={statusFilter} onValueChange={onStatusChange}>
          <SelectTrigger className="h-12 w-full min-h-12 rounded-2xl bg-gray-50/50 border-gray-200 font-bold text-gray-600 hover:bg-white transition-colors">
            <div className="flex items-center gap-2">
              <Filter size={16} className="text-gray-400" />
              <SelectValue placeholder="All Statuses" />
            </div>
          </SelectTrigger>
          <SelectContent className="rounded-2xl border-gray-100 shadow-2xl p-1 bg-white/95 backdrop-blur-md">
            <SelectItem value="all" className="rounded-xl px-4 py-2.5 font-bold text-gray-500">
              All Statuses
            </SelectItem>
            <SelectItem
              value="Expired"
              className="rounded-xl px-4 py-2.5 font-bold text-red-600 focus:bg-red-50 focus:text-red-700"
            >
              Expired
            </SelectItem>
            <SelectItem
              value="Expiring Soon"
              className="rounded-xl px-4 py-2.5 font-bold text-amber-600 focus:bg-amber-50 focus:text-amber-700"
            >
              Expiring Soon
            </SelectItem>
            <SelectItem
              value="Healthy"
              className="rounded-xl px-4 py-2.5 font-bold text-green-600 focus:bg-green-50 focus:text-green-700"
            >
              Healthy
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button
        variant="ghost"
        onClick={onReset}
        className="h-12 px-5 rounded-2xl text-gray-500 hover:text-red-500 hover:bg-red-50 transition-all font-bold gap-2 ml-auto lg:ml-0 active:scale-95"
      >
        <RotateCcw size={16} />
        Reset Filters
      </Button>
    </div>
  )
}
