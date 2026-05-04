import { Search, Filter, Calendar } from 'lucide-react'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface RefundFilterProps {
  searchTerm: string
  onSearchChange: (value: string) => void
  statusFilter: string
  onStatusChange: (value: string) => void
}

export default function RefundFilter({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
}: RefundFilterProps) {
  return (
    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm mb-6 flex flex-col lg:flex-row lg:items-center gap-4 justify-between w-full">
      <div className="flex flex-1 flex-wrap gap-4 items-center">
        <div className="relative flex-1 max-w-md group">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-900 transition-colors">
            <Search size={18} />
          </div>
          <Input
            placeholder="Search by Refund ID, Order ID or User..."
            className="pl-10 h-11 rounded-xl border-transparent bg-gray-50 focus:bg-white focus:border-gray-200 transition-all shadow-none font-semibold text-gray-700"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div className="w-full md:w-48">
          <Select value={statusFilter} onValueChange={onStatusChange}>
            <SelectTrigger className="h-11 w-full min-h-11 rounded-xl bg-gray-50 border-transparent focus:bg-white focus:border-gray-200 font-semibold text-gray-600">
              <div className="flex items-center gap-2">
                <Filter size={16} className="text-gray-400" />
                <SelectValue placeholder="All Status" />
              </div>
            </SelectTrigger>
            <SelectContent className="rounded-xl border-gray-100 shadow-xl">
              <SelectItem value="all" className="rounded-lg">
                All Status
              </SelectItem>
              <SelectItem value="Pending" className="rounded-lg">
                Pending
              </SelectItem>
              <SelectItem value="Processing" className="rounded-lg">
                Processing
              </SelectItem>
              <SelectItem value="Approved" className="rounded-lg">
                Approved
              </SelectItem>
              <SelectItem value="Rejected" className="rounded-lg">
                Rejected
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Date Range Filter (Small) */}
      <div className="flex items-center gap-1 bg-gray-50/80 border border-gray-100 rounded-lg px-2 h-10 shadow-sm shrink-0">
        <Calendar size={14} className="text-gray-400 mr-1" />
        <input
          type="date"
          className="bg-transparent border-none text-gray-600 font-semibold text-xs focus:outline-none focus:ring-0 w-[95px] p-0"
          title="Start Date"
        />
        <span className="text-gray-300 font-medium">-</span>
        <input
          type="date"
          className="bg-transparent border-none text-gray-600 font-semibold text-xs focus:outline-none focus:ring-0 w-[95px] p-0"
          title="End Date"
        />
      </div>
    </div>
  )
}
