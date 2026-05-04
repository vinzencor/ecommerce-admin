import { Search, RotateCcw, Star, Filter } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface VendorFilterProps {
  searchTerm: string
  setSearchTerm: (value: string) => void
  statusFilter: string
  setStatusFilter: (value: string) => void
  activeFilter: string
  setActiveFilter: (value: string) => void
  favoriteOnly: boolean
  setFavoriteOnly: (value: boolean) => void
  onReset: () => void
}

export default function VendorFilter({
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  activeFilter,
  setActiveFilter,
  favoriteOnly,
  setFavoriteOnly,
  onReset,
}: VendorFilterProps) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row items-center gap-3 w-full">
      {/* Search - Takes up remaining space */}
      <div className="relative flex-1 group w-full md:max-w-xs lg:max-w-md">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-900 transition-colors">
          <Search size={16} />
        </div>
        <Input
          placeholder="Search store or email..."
          className="pl-9 h-10 bg-gray-50/50 border-gray-200 rounded-xl focus:bg-white transition-all font-medium text-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Approval Status Dropdown */}
      <div className="w-full md:w-40 shrink-0">
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="h-10 min-h-10 w-full rounded-xl bg-gray-50/50 border-gray-200 font-bold text-gray-700 hover:bg-white/80 transition-all text-xs">
            <div className="flex items-center gap-2">
              <Filter size={14} className="text-gray-400" />
              <SelectValue placeholder="Approval" />
            </div>
          </SelectTrigger>
          <SelectContent className="rounded-xl border-gray-100 shadow-xl font-bold">
            <SelectItem value="all">All Approvals</SelectItem>
            <SelectItem value="PENDING">Pending Only</SelectItem>
            <SelectItem value="APPROVED">Approved Only</SelectItem>
            <SelectItem value="REJECTED">Rejected Only</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Account Status Dropdown */}
      <div className="w-full md:w-40 shrink-0">
        <Select value={activeFilter} onValueChange={setActiveFilter}>
          <SelectTrigger className="h-10 min-h-10 w-full rounded-xl bg-gray-50/50 border-gray-200 font-bold text-gray-700 hover:bg-white/80 transition-all text-xs">
            <div className="flex items-center gap-2">
              <Filter size={14} className="text-gray-400" />
              <SelectValue placeholder="Account Status" />
            </div>
          </SelectTrigger>
          <SelectContent className="rounded-xl border-gray-100 shadow-xl font-bold">
            <SelectItem value="all">All Accounts</SelectItem>
            <SelectItem value="active">Active Only</SelectItem>
            <SelectItem value="inactive">Inactive Only</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Favorite Filter */}
      <Button
        variant="outline"
        onClick={() => setFavoriteOnly(!favoriteOnly)}
        className={`h-10 rounded-xl border-gray-200 transition-all font-bold px-3 text-xs shrink-0 ${
          favoriteOnly
            ? 'bg-yellow-50 border-yellow-200 text-yellow-600 hover:bg-yellow-100 shadow-sm'
            : 'bg-gray-50/50 hover:bg-gray-100 text-gray-500'
        }`}
      >
        <Star size={16} className={`mr-2 ${favoriteOnly ? 'fill-yellow-600' : 'fill-none'}`} />
        Favorites
      </Button>

      {/* Reset */}
      <Button
        variant="outline"
        onClick={onReset}
        className="h-10 rounded-xl border-gray-200 hover:bg-gray-50 text-gray-600 px-3 font-bold shrink-0 transition-all active:scale-95 text-xs"
      >
        <RotateCcw size={16} className="mr-2" />
        Reset
      </Button>
    </div>
  )
}
