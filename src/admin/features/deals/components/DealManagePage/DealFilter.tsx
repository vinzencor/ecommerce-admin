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

interface DealFilterProps {
  searchTerm: string
  onSearchChange: (value: string) => void
  statusFilter: string
  onStatusChange: (value: string) => void
  fromDate: string
  onFromDateChange: (value: string) => void
  toDate: string
  onToDateChange: (value: string) => void
  onReset: () => void
}

export default function DealFilter({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  fromDate,
  onFromDateChange,
  toDate,
  onToDateChange,
  onReset,
}: DealFilterProps) {
  return (
    <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] flex flex-wrap gap-4 items-center mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
      {/* Search Bar */}
      <div className="relative flex-1 min-w-[280px] max-w-md group">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500 transition-colors">
          <Search size={18} />
        </div>
        <Input
          placeholder="Search deals by product name..."
          className="pl-12 h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all shadow-none font-medium"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {/* Date Range Filter */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1 bg-gray-50/50 border border-gray-100 rounded-xl px-3 h-12 shadow-sm shrink-0">
          <Calendar size={14} className="text-gray-400 mr-1" />
          <input
            type="date"
            value={fromDate}
            onChange={(e) => onFromDateChange(e.target.value)}
            className="bg-transparent border-none text-gray-600 font-semibold text-xs focus:outline-none focus:ring-0 w-[100px] p-0"
            title="From Date"
          />
          <span className="text-gray-300 font-medium">-</span>
          <input
            type="date"
            value={toDate}
            onChange={(e) => onToDateChange(e.target.value)}
            className="bg-transparent border-none text-gray-600 font-semibold text-xs focus:outline-none focus:ring-0 w-[100px] p-0"
            title="To Date"
          />
        </div>
      </div>

      {/* Status Filter */}
      <div className="w-full md:w-48">
        <Select value={statusFilter} onValueChange={onStatusChange}>
          <SelectTrigger className="h-12 w-full min-h-12 rounded-xl bg-gray-50/50 border-gray-200 font-bold">
            <div className="flex items-center gap-2">
              <Filter size={16} className="text-gray-400" />
              <SelectValue placeholder="All Status" />
            </div>
          </SelectTrigger>
          <SelectContent className="rounded-xl border-none shadow-2xl bg-white/95 backdrop-blur-xl p-1">
            <SelectItem value="all" className="rounded-lg font-medium">
              All Status
            </SelectItem>
            <SelectItem value="true" className="rounded-lg font-medium text-green-600">
              Active
            </SelectItem>
            <SelectItem value="false" className="rounded-lg font-medium text-gray-400">
              Inactive
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Reset Button */}
      <Button
        variant="ghost"
        onClick={onReset}
        className="h-12 px-4 rounded-xl text-gray-500 hover:text-orange-600 hover:bg-orange-50 transition-all font-bold gap-2 ml-auto active:scale-95"
      >
        <RotateCcw size={16} />
        Refresh
      </Button>
    </div>
  )
}
