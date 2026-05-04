import { Search, Calendar } from 'lucide-react'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface ReviewFilterProps {
  searchTerm: string
  setSearchTerm: (value: string) => void
  status: string
  setStatus: (value: string) => void
  rating: string
  setRating: (value: string) => void
}

export default function ReviewFilter({
  searchTerm,
  setSearchTerm,
  status,
  setStatus,
  rating,
  setRating,
}: ReviewFilterProps) {
  return (
    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm mb-6 space-y-4 lg:space-y-0 lg:flex lg:items-center lg:gap-4 lg:justify-between w-full">
      <div className="flex flex-col md:flex-row md:items-center gap-4 flex-1">
        {/* Search Input */}
        <div className="relative flex-1 group">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-900 transition-colors"
          />
          <Input
            placeholder="Search reviews, products, users..."
            className="pl-11 h-12 bg-gray-50/50 border-gray-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          {/* Status Filter */}
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="h-12 min-h-12 w-full sm:w-44 bg-gray-50/50 border-gray-200 rounded-xl font-bold">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent className="rounded-xl border-gray-100 shadow-xl">
              <SelectItem value="all" className="font-medium rounded-lg">
                All Status
              </SelectItem>
              <SelectItem value="APPROVED" className="font-medium rounded-lg text-green-600">
                Approved
              </SelectItem>
              <SelectItem value="PENDING" className="font-medium rounded-lg text-orange-600">
                Pending
              </SelectItem>
              <SelectItem value="REJECTED" className="font-medium rounded-lg text-red-600">
                Rejected
              </SelectItem>
            </SelectContent>
          </Select>

          {/* Rating Filter */}
          <Select value={rating} onValueChange={setRating}>
            <SelectTrigger className="h-12 min-h-12 w-full sm:w-40 bg-gray-50/50 border-gray-200 rounded-xl font-bold">
              <SelectValue placeholder="All Ratings" />
            </SelectTrigger>
            <SelectContent className="rounded-xl border-gray-100 shadow-xl">
              <SelectItem value="all" className="font-medium rounded-lg">
                All Ratings
              </SelectItem>
              {[5, 4, 3, 2, 1].map((r) => (
                <SelectItem key={r} value={r.toString()} className="font-medium rounded-lg">
                  {r} Stars
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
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
