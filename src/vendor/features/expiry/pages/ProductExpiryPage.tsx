import { useState, useEffect } from 'react'
import { useProductExpiry } from '../hooks/useProductExpiry'
import ExpiryList from '../components/ExpiryList'
import ExpiryFilter from '../components/ExpiryFilter'
import ExpiryPagination from '../components/ExpiryPagination'
import { AlertCircle, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function ProductExpiryPage() {
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [page, setPage] = useState(1)
  const limit = 10
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
      setPage(1)
    }, 500)
    return () => clearTimeout(timer)
  }, [search])

  const handleStatusChange = (val: string) => {
    setStatus(val)
    setPage(1)
  }

  const handleStartDateChange = (val: string) => {
    setStartDate(val)
    setPage(1)
  }

  const handleEndDateChange = (val: string) => {
    setEndDate(val)
    setPage(1)
  }

  const { data, isLoading, error } = useProductExpiry(debouncedSearch, status, startDate, endDate)

  if (error) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center space-y-4">
        <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-500">
          <AlertCircle size={32} />
        </div>
        <h2 className="text-xl font-black text-gray-900">Failed to load expiry report</h2>
        <p className="text-gray-500 font-bold">Please try again later</p>
      </div>
    )
  }

  const handleReset = () => {
    setSearch('')
    setDebouncedSearch('')
    setStatus('all')
    setStartDate('')
    setEndDate('')
    setPage(1)
  }

  const items = data?.data ?? []
  const totalCount = items.length
  const totalPages = Math.ceil(totalCount / limit)
  const paginatedItems = items.slice((page - 1) * limit, page * limit)

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-1 mb-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Expiry Report</h1>
          <p className="text-gray-500 font-medium flex items-center gap-2">
            Track and manage products nearing their expiration date
            <span className="h-1.5 w-1.5 rounded-full bg-gray-300" />
            <span className="text-gray-900">{data?.data?.length ?? 0} Total Items</span>
          </p>
        </div>

        <div className="flex gap-3">
          <Button
            variant="outline"
            className="rounded-xl font-bold border-gray-200 text-gray-600 hover:bg-gray-50 h-11"
          >
            <Download size={18} className="mr-2" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Filters */}
      <ExpiryFilter
        searchTerm={search}
        onSearchChange={setSearch}
        statusFilter={status}
        onStatusChange={handleStatusChange}
        startDate={startDate}
        onStartDateChange={handleStartDateChange}
        endDate={endDate}
        onEndDateChange={handleEndDateChange}
        onReset={handleReset}
      />

      {/* Expiry Table */}
      <ExpiryList
        items={paginatedItems}
        isLoading={isLoading}
        page={page}
        limit={limit}
        totalCount={totalCount}
      />

      {/* Pagination */}
      {totalPages > 1 && (
        <ExpiryPagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      )}
    </div>
  )
}
