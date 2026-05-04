import { Calendar, Store, Package, FileText, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { exportToCSV, exportToPDF } from '../../utils/exportUtils'

export interface FilterState {
  startDate: string
  endDate: string
  vendor: string
  status: string
}

interface ReportsFiltersProps {
  filters: FilterState
  onFilterChange: (filters: FilterState) => void
  reportData?: any
}

export default function ReportsFilters({ filters, onFilterChange, reportData }: ReportsFiltersProps) {
  const handleExportCSV = () => {
    if (reportData) {
      exportToCSV('business_report', reportData)
    }
  }

  const handleExportPDF = () => {
    exportToPDF()
  }

  return (
    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 print:hidden">
      <div className="flex flex-wrap items-center gap-3">
        {/* Date Range Filters */}
        <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-xl px-3 h-11 shadow-sm">
          <Calendar size={18} className="text-gray-400 mr-1" />
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              Start Date
            </span>
            <input
              type="date"
              value={filters.startDate}
              onChange={(e) => onFilterChange({ ...filters, startDate: e.target.value })}
              className="bg-transparent border-none text-gray-600 font-bold text-sm focus:outline-none focus:ring-0 w-[115px] p-0"
              title="Start Date"
            />
          </div>
          <span className="text-gray-300 font-medium px-2">-</span>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              End Date
            </span>
            <input
              type="date"
              value={filters.endDate}
              onChange={(e) => onFilterChange({ ...filters, endDate: e.target.value })}
              className="bg-transparent border-none text-gray-600 font-bold text-sm focus:outline-none focus:ring-0 w-[115px] p-0"
              title="End Date"
            />
          </div>
        </div>

        {/* Vendor Filter */}
        <Select
          value={filters.vendor}
          onValueChange={(val) => onFilterChange({ ...filters, vendor: val })}
        >
          <SelectTrigger className="w-[180px] h-11 rounded-xl border-gray-200 bg-white font-bold text-gray-600 shadow-sm">
            <div className="flex items-center">
              <Store size={18} className="mr-2 text-gray-400" />
              <SelectValue placeholder="All Vendors" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Vendors</SelectItem>
            <SelectItem value="v1">Tech Hub</SelectItem>
            <SelectItem value="v2">Fashion Plus</SelectItem>
            <SelectItem value="v3">Home Essentials</SelectItem>
          </SelectContent>
        </Select>

        {/* Order Status Filter */}
        <Select
          value={filters.status}
          onValueChange={(val) => onFilterChange({ ...filters, status: val })}
        >
          <SelectTrigger className="w-[180px] h-11 rounded-xl border-gray-200 bg-white font-bold text-gray-600 shadow-sm">
            <div className="flex items-center">
              <Package size={18} className="mr-2 text-gray-400" />
              <SelectValue placeholder="All Statuses" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="processing">Processing</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
            <SelectItem value="refunded">Refunded</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-3">
        <Button
          onClick={handleExportCSV}
          variant="outline"
          className="h-11 rounded-xl border-gray-200 bg-white font-bold text-gray-600 shadow-sm hover:text-gray-900"
        >
          <FileText size={18} className="mr-2" />
          Export CSV
        </Button>
        <Button
          onClick={handleExportPDF}
          className="h-11 rounded-xl bg-gray-900 hover:bg-black text-white font-bold shadow-lg shadow-gray-200"
        >
          <Download size={18} className="mr-2" />
          Export PDF
        </Button>
      </div>
    </div>
  )
}
