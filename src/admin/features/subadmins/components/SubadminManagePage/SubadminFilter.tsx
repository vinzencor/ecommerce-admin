import { Search, Filter, RotateCcw, Shield } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface SubadminFilterProps {
  searchTerm: string
  setSearchTerm: (value: string) => void
  roleFilter: string
  setRoleFilter: (value: string) => void
  statusFilter: string
  setStatusFilter: (value: string) => void
  onReset: () => void
}

export default function SubadminFilter({
  searchTerm,
  setSearchTerm,
  roleFilter,
  setRoleFilter,
  statusFilter,
  setStatusFilter,
  onReset,
}: SubadminFilterProps) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6 space-y-4 lg:space-y-0 lg:flex lg:items-center lg:gap-4 lg:justify-between w-full">
      <div className="flex flex-col md:flex-row md:items-center gap-4 flex-1">
        {/* Search */}
        <div className="relative flex-1 group max-w-md">
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-900 transition-colors">
            <Search size={18} />
          </div>
          <Input
            placeholder="Search by name or email..."
            className="pl-11 h-12 bg-gray-50/50 border-gray-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Role Filter */}
        <div className="w-full md:w-48">
          <Select value={roleFilter} onValueChange={setRoleFilter}>
            <SelectTrigger className="h-12 min-h-12 w-full rounded-xl bg-gray-50/50 border-gray-200 font-medium">
              <div className="flex items-center gap-2">
                <Shield size={16} className="text-gray-400" />
                <SelectValue placeholder="All Roles" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              <SelectItem value="Manager">Manager</SelectItem>
              <SelectItem value="Editor">Editor</SelectItem>
              <SelectItem value="Support">Support</SelectItem>
              <SelectItem value="Analyst">Analyst</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Status Filter */}
        <div className="w-full md:w-48">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="h-12 min-h-12 w-full rounded-xl bg-gray-50/50 border-gray-200 font-medium">
              <div className="flex items-center gap-2">
                <Filter size={16} className="text-gray-400" />
                <SelectValue placeholder="All Status" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
              <SelectItem value="suspended">Suspended</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Reset */}
      <Button
        variant="outline"
        onClick={onReset}
        className="h-12 rounded-xl border-gray-200 hover:bg-gray-50 text-gray-600 px-4 font-bold shrink-0"
      >
        <RotateCcw size={18} className="mr-2" />
        Reset
      </Button>
    </div>
  )
}
