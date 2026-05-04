import { Search, RotateCcw, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface TestimonialFilterProps {
  searchTerm: string
  onSearchChange: (val: string) => void
  statusFilter: string
  onStatusChange: (val: string) => void
  ratingFilter: string
  onRatingChange: (val: string) => void
  onReset: () => void
}

export default function TestimonialFilter({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  ratingFilter,
  onRatingChange,
  onReset,
}: TestimonialFilterProps) {
  return (
    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-4">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search */}
        <div className="flex-1 relative group">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-900 transition-colors"
            size={18}
          />
          <input
            type="text"
            placeholder="Search by name or message..."
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border-none rounded-xl text-sm font-bold text-gray-900 focus:ring-2 focus:ring-gray-900/10 transition-all placeholder:text-gray-400"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        {/* Status Filter */}
        <div className="w-full md:w-48">
          <Select value={statusFilter} onValueChange={onStatusChange}>
            <SelectTrigger className="w-full h-11 bg-gray-50 border-none rounded-xl text-sm font-bold focus:ring-2 focus:ring-gray-900/10">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Rating Filter */}
        <div className="w-full md:w-48">
          <Select value={ratingFilter} onValueChange={onRatingChange}>
            <SelectTrigger className="w-full h-11 bg-gray-50 border-none rounded-xl text-sm font-bold focus:ring-2 focus:ring-gray-900/10">
              <div className="flex items-center gap-2">
                <Star size={14} className="text-amber-400 fill-amber-400" />
                <SelectValue placeholder="Rating" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Ratings</SelectItem>
              {[5, 4, 3, 2, 1].map((star) => (
                <SelectItem key={star} value={String(star)}>
                  {star} Stars
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Reset */}
        <Button
          variant="outline"
          onClick={onReset}
          className="h-11 rounded-xl font-bold text-gray-500 border-gray-100 hover:bg-gray-50 hover:text-gray-900 group shrink-0"
        >
          <RotateCcw
            size={18}
            className="mr-2 group-hover:rotate-[-180deg] transition-transform duration-500"
          />
          Reset
        </Button>
      </div>
    </div>
  )
}
