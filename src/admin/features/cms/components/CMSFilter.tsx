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

interface CMSFilterProps {
  searchTerm: string
  onSearchChange: (value: string) => void
  statusFilter: string
  onStatusChange: (value: string) => void
  onReset: () => void
  placeholder?: string
}

export default function CMSFilter({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  onReset,
  placeholder = 'Search...',
}: CMSFilterProps) {
  return (
    <div className="bg-white/80 backdrop-blur-xl p-4 md:p-6 rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] flex flex-wrap gap-4 items-center mb-6">
      <div className="relative flex-1 min-w-[200px] max-w-md group">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors">
          <Search size={18} />
        </div>
        <Input
          placeholder={placeholder}
          className="pl-12 h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all shadow-none font-medium"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="w-full md:w-48">
        <Select value={statusFilter} onValueChange={onStatusChange}>
          <SelectTrigger className="h-12 w-full min-h-12 rounded-xl bg-gray-50/50 border-gray-100 font-medium cursor-pointer">
            <div className="flex items-center gap-2">
              <Filter size={16} className="text-gray-400" />
              <SelectValue placeholder="All Status" />
            </div>
          </SelectTrigger>
          <SelectContent className="rounded-xl border-gray-100 shadow-xl cursor-pointer">
            <SelectItem value="all" className="rounded-lg cursor-pointer">
              All Status
            </SelectItem>
            <SelectItem value="active" className="rounded-lg cursor-pointer">
              Active
            </SelectItem>
            <SelectItem value="inactive" className="rounded-lg cursor-pointer">
              Inactive
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button
        variant="ghost"
        onClick={onReset}
        className="h-12 px-4 rounded-xl text-gray-500 hover:text-red-600 hover:bg-red-50 transition-all font-semibold gap-2 ml-auto"
      >
        <RotateCcw size={16} />
        Reset
      </Button>
    </div>
  )
}
