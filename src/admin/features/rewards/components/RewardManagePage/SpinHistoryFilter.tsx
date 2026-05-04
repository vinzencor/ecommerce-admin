import { Search, Filter } from 'lucide-react'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface SpinHistoryFilterProps {
  searchTerm: string
  onSearchChange: (value: string) => void
  statusFilter: string
  onStatusChange: (value: string) => void
}

export default function SpinHistoryFilter({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
}: SpinHistoryFilterProps) {
  return (
    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-wrap gap-4 items-center mb-6">
      <div className="relative flex-1 max-w-md group">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-900 transition-colors">
          <Search size={18} />
        </div>
        <Input
          placeholder="Search by user or reward..."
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
            <SelectItem value="Claimed" className="rounded-lg">
              Claimed
            </SelectItem>
            <SelectItem value="Pending" className="rounded-lg">
              Pending
            </SelectItem>
            <SelectItem value="Expired" className="rounded-lg">
              Expired
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
