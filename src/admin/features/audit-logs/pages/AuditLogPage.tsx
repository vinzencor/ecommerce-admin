import { useCallback } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { History } from 'lucide-react'
import { useAuditLogs } from '../hooks/useAuditLog'
import { useDebounce } from '@/hooks/useDebounce'
import TableSkeleton from '@/admin/components/shared/TableSkeleton'
import Pagination from '@/admin/components/shared/Pagination'

// New modular components
import AuditLogHeader from '../components/AuditLogManagePage/AuditLogHeader'
import AuditLogFilter from '../components/AuditLogManagePage/AuditLogFilter'
import AuditLogList from '../components/AuditLogManagePage/AuditLogList'

export default function AuditLogPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  // Derive state from URL
  const searchTerm = searchParams.get('search') || ''
  const startDate = searchParams.get('fromDate') || ''
  const endDate = searchParams.get('toDate') || ''
  const page = parseInt(searchParams.get('page') || '1', 10)
  const limit = 20

  const debouncedSearch = useDebounce(searchTerm, 500)

  const { data, isLoading } = useAuditLogs(page, limit, debouncedSearch, startDate, endDate)

  const logs = data?.data?.logs || []
  const pagination = data?.data?.pagination || { total: 0, page: 1, limit: 20 }
  const totalPages = Math.ceil(pagination.total / pagination.limit)

  const updateFilters = useCallback(
    (updates: Record<string, string | null>) => {
      const newParams = new URLSearchParams(searchParams)
      Object.entries(updates).forEach(([key, value]) => {
        if (value) newParams.set(key, value)
        else newParams.delete(key)
      })
      // Reset to page 1 on search or date change
      if (
        updates.search !== undefined ||
        updates.fromDate !== undefined ||
        updates.toDate !== undefined
      ) {
        if (!updates.page) newParams.delete('page')
      }
      navigate(`?${newParams.toString()}`, { replace: true })
    },
    [searchParams, navigate]
  )

  const handleSearchChange = (val: string) => updateFilters({ search: val })
  const handleStartDateChange = (val: string) => updateFilters({ fromDate: val })
  const handleEndDateChange = (val: string) => updateFilters({ toDate: val })
  const setPage = (p: number) => updateFilters({ page: p.toString() })

  const handleReset = () => {
    navigate('', { replace: true })
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gray-900 rounded-2xl">
            <History className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Admin Audit Logs</h1>
            <p className="text-gray-500 font-medium">Monitor system activities and admin actions</p>
          </div>
        </div>
        <TableSkeleton
          columns={[
            { label: 'SL', type: 'number' },
            { label: 'Action & Entity', type: 'text' },
            { label: 'Admin ID', type: 'text' },
            { label: 'IP Address', type: 'text' },
            { label: 'Date & Time', type: 'text' },
            { label: 'View', type: 'action' },
          ]}
          rows={8}
        />
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <AuditLogHeader />

      <AuditLogFilter
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        startDate={startDate}
        onStartDateChange={handleStartDateChange}
        endDate={endDate}
        onEndDateChange={handleEndDateChange}
        onReset={handleReset}
      />

      <AuditLogList logs={logs} pagination={pagination} page={page} limit={limit} />

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      )}
    </div>
  )
}
