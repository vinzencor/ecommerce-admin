import { Search, SlidersHorizontal } from 'lucide-react'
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
  rating: string
  setRating: (value: string) => void
  status: string
  setStatus: (value: string) => void
}

export default function ReviewFilter({
  searchTerm,
  setSearchTerm,
  rating,
  setRating,
  status,
  setStatus,
}: ReviewFilterProps) {
  return (
    <div className="flex flex-col md:flex-row items-center gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm transition-all duration-300">
      <div className="relative flex-1 group">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-900 transition-colors"
          size={18}
        />
        <input
          type="text"
          placeholder="Search reviews or products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-gray-50 border border-transparent h-12 pl-12 pr-4 rounded-xl focus:bg-white focus:border-gray-200 text-sm font-bold tracking-tight outline-none transition-all placeholder:text-gray-400 placeholder:font-medium"
        />
      </div>

      <div className="flex items-center gap-4 w-full md:w-auto">
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-full md:w-40 h-12 bg-gray-50 border-transparent rounded-xl text-xs font-bold uppercase tracking-widest outline-none focus:ring-0 focus:border-gray-200 transition-all">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent className="rounded-xl border-gray-100 shadow-xl">
            <SelectItem value="all" className="text-xs font-bold uppercase py-2.5">
              All Status
            </SelectItem>
            <SelectItem value="APPROVED" className="text-xs font-bold uppercase py-2.5">
              Approved
            </SelectItem>
            <SelectItem value="PENDING" className="text-xs font-bold uppercase py-2.5">
              Pending
            </SelectItem>
            <SelectItem value="REJECTED" className="text-xs font-bold uppercase py-2.5">
              Rejected
            </SelectItem>
          </SelectContent>
        </Select>

        <Select value={rating} onValueChange={setRating}>
          <SelectTrigger className="w-full md:w-40 h-12 bg-gray-50 border-transparent rounded-xl text-xs font-bold uppercase tracking-widest outline-none focus:ring-0 focus:border-gray-200 transition-all">
            <SelectValue placeholder="All Ratings" />
          </SelectTrigger>
          <SelectContent className="rounded-xl border-gray-100 shadow-xl">
            <SelectItem value="all" className="text-xs font-bold uppercase py-2.5">
              All Ratings
            </SelectItem>
            {[5, 4, 3, 2, 1].map((r) => (
              <SelectItem
                key={r}
                value={r.toString()}
                className="text-xs font-bold uppercase py-2.5"
              >
                {r} Stars
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <button className="w-12 h-12 flex items-center justify-center bg-gray-900 rounded-xl text-white hover:bg-black transition-all active:scale-95 shadow-lg shadow-gray-900/10 shrink-0">
          <SlidersHorizontal size={18} />
        </button>
      </div>
    </div>
  )
}
