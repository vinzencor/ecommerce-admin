import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Send, Calendar, Search, Filter } from 'lucide-react'

interface NotificationHeaderProps {
  onSend: () => void
  startDate: string
  endDate: string
  onStartDateChange: (v: string) => void
  onEndDateChange: (v: string) => void
  searchTerm: string
  onSearchChange: (v: string) => void
  statusFilter: string
  onStatusChange: (v: string) => void
}

export default function NotificationHeader({
  onSend,
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
}: NotificationHeaderProps) {
  return (
    <div className="mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Notification Management
          </h1>
          <p className="text-gray-500 mt-1">Manage and send app notifications to users.</p>
        </div>
        <Button
          onClick={onSend}
          className="h-11 px-5 bg-black text-white hover:bg-gray-800 rounded-xl font-bold"
        >
          <Send className="w-4 h-4 mr-2" />
          Send Notification
        </Button>
      </div>

      {/* Filters Row */}
      <div className="bg-white/50 backdrop-blur-sm p-4 rounded-2xl border border-gray-100 shadow-sm mt-6 flex flex-col lg:flex-row lg:items-center gap-4">
        {/* Search */}
        <div className="relative flex-1 group">
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors">
            <Search size={18} />
          </div>
          <Input
            placeholder="Search notifications..."
            className="pl-11 h-11 bg-gray-50/50 border-gray-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 transition-all font-medium"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Status Filter */}
          <div className="w-full sm:w-40">
            <Select value={statusFilter} onValueChange={onStatusChange}>
              <SelectTrigger className="h-11 rounded-xl bg-gray-50/50 border-gray-200 font-medium">
                <div className="flex items-center gap-2">
                  <Filter size={15} className="text-gray-400" />
                  <SelectValue placeholder="Status" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Sent">Sent</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Failed">Failed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Date Range Filter */}
          <div className="flex items-center gap-1 bg-gray-50/50 border border-gray-200 rounded-xl px-3 h-11 shadow-sm shrink-0">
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
      </div>
    </div>
  )
}
