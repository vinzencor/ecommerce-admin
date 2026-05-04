import { Search, RotateCcw, Calendar } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface ReturnFilterProps {
  searchTerm: string
  setSearchTerm: (value: string) => void
  statusFilter: string
  setStatusFilter: (value: string) => void
  onReset: () => void
}

export default function ReturnFilter({
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  onReset,
}: ReturnFilterProps) {
  return (
    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm mb-6 flex flex-col lg:flex-row lg:items-center gap-4 justify-between w-full">
      <div className="flex flex-1 flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <Input
            placeholder="Search by Order ID or Customer..."
            className="pl-10 h-11 bg-gray-50 border-transparent focus:bg-white focus:border-gray-200 rounded-xl transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="w-full md:w-48">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="h-11 bg-gray-50 border-transparent focus:bg-white focus:border-gray-200 rounded-xl">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="PENDING">Pending</SelectItem>
              <SelectItem value="APPROVED">Approved</SelectItem>
              <SelectItem value="REJECTED">Rejected</SelectItem>
              <SelectItem value="RETURN_REQUESTED">Return Requested</SelectItem>
              <SelectItem value="RETURNED">Returned</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button
          variant="ghost"
          className="h-11 px-4 text-gray-500 hover:text-gray-900 font-semibold rounded-xl hover:bg-gray-100"
          onClick={onReset}
        >
          <RotateCcw size={18} className="mr-2" />
          Reset
        </Button>
      </div>

      <div className="flex items-center">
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
    </div>
  )
}
