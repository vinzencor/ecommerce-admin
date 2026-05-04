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

interface CategoryFilterProps {
  searchTerm: string
  setSearchTerm: (value: string) => void
  statusFilter: string
  setStatusFilter: (value: string) => void
  onReset: () => void
  placeholder?: string
}

export default function CategoryFilter({
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  onReset,
  placeholder = 'Search categories...',
}: CategoryFilterProps) {
  return (
    <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] mb-6 space-y-4 lg:space-y-0 lg:flex lg:items-center lg:gap-4 lg:justify-between w-full animate-in slide-in-from-top-4 duration-500 delay-150">
      <div className="flex flex-col md:flex-row md:items-center gap-4 flex-1">
        {/* Search */}
        <div className="relative flex-1 group max-w-md">
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-900 transition-colors">
            <Search size={18} />
          </div>
          <Input
            placeholder={placeholder}
            className="pl-11 h-12 min-h-12 bg-gray-50/50 border-gray-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Status Filter */}
        <div className="w-full md:w-56">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="h-12 w-full min-h-12 rounded-xl bg-gray-50/50 border-gray-200 font-medium focus:ring-gray-900/5 transition-all shadow-none">
              <div className="flex items-center gap-2 text-gray-600">
                <Filter size={16} className="text-gray-400" />
                <SelectValue placeholder="All Status" />
              </div>
            </SelectTrigger>
            <SelectContent className="rounded-2xl border-gray-100 shadow-xl p-2 bg-white/95 backdrop-blur-xl">
              <SelectItem value="all" className="rounded-xl font-medium focus:bg-gray-50 py-2.5">
                All Status
              </SelectItem>
              <SelectItem value="active" className="rounded-xl font-medium focus:bg-gray-50 py-2.5">
                Active Only
              </SelectItem>
              <SelectItem
                value="inactive"
                className="rounded-xl font-medium focus:bg-gray-50 py-2.5"
              >
                Inactive Only
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Reset */}
        <Button
          variant="ghost"
          onClick={onReset}
          className="h-10 rounded-lg border border-gray-100 bg-white hover:bg-gray-50 text-gray-500 hover:text-gray-900 px-4 font-bold transition-all shadow-sm"
        >
          <RotateCcw size={16} className="mr-2" />
          Reset
        </Button>
      </div>
    </div>
  )
}
