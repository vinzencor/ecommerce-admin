import { Search, Filter, RotateCcw } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface ReferralFilterProps {
  searchTerm: string
  onSearchChange: (value: string) => void
  statusFilter: string
  onStatusChange: (value: string) => void
  onReset: () => void
}

export default function ReferralFilter({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  onReset,
}: ReferralFilterProps) {
  return (
    <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] mb-6 space-y-4 md:space-y-0 md:flex md:items-center md:gap-4">
      {/* Search */}
      <div className="relative flex-1 group">
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-900 transition-colors">
          <Search size={18} />
        </div>
        <Input
          placeholder="Search referrers or friends..."
          className="pl-11 h-12 min-h-12 bg-gray-50/50 border-gray-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-bold text-gray-700"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {/* Status Filter */}
      <div className="w-full md:w-56">
        <Select value={statusFilter} onValueChange={onStatusChange}>
          <SelectTrigger className="h-12 w-full min-h-12 rounded-xl bg-gray-50/50 border-gray-200 font-bold focus:ring-gray-900/5 transition-all">
            <div className="flex items-center gap-2 text-gray-600 px-1">
              <Filter size={16} className="text-gray-400" />
              <SelectValue placeholder="All Status" />
            </div>
          </SelectTrigger>
          <SelectContent className="rounded-2xl border-gray-100 shadow-2xl p-2 min-w-40">
            <SelectItem value="all" className="rounded-xl font-bold py-2 focus:bg-gray-50">
              All Status
            </SelectItem>
            <SelectItem
              value="SUCCESSFUL"
              className="rounded-xl font-bold py-2 text-green-600 focus:bg-gray-50"
            >
              Successful
            </SelectItem>
            <SelectItem
              value="PENDING"
              className="rounded-xl font-bold py-2 text-amber-600 focus:bg-gray-50"
            >
              Pending
            </SelectItem>
            <SelectItem
              value="EXPIRED"
              className="rounded-xl font-bold py-2 text-gray-400 focus:bg-gray-50"
            >
              Expired
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Reset */}
      <Button
        variant="ghost"
        onClick={onReset}
        className="h-12 min-h-12 rounded-xl border border-gray-100 bg-white hover:bg-gray-50 text-gray-500 hover:text-gray-900 px-6 font-bold transition-all shadow-sm"
      >
        <RotateCcw size={18} className="mr-2" />
        Reset
      </Button>
    </div>
  )
}
