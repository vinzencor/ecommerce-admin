import { useNavigate, useSearchParams } from 'react-router-dom'
import { useDeals } from '../hooks/useDeals'
import DealHeader from '../components/DealManagePage/DealHeader'
import DealList from '../components/DealManagePage/DealList'
import DealFilter from '../components/DealManagePage/DealFilter'
import DealPagination from '../components/DealManagePage/DealPagination'
import { useDebounce } from '@/hooks/useDebounce'
import { useCallback } from 'react'

export default function DealsPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  // Derive state from URL
  const searchTerm = searchParams.get('search') || ''
  const statusFilter = searchParams.get('status') || 'all'
  const fromDate = searchParams.get('fromDate') || ''
  const toDate = searchParams.get('toDate') || ''
  const page = Number(searchParams.get('page')) || 1
  const limit = 10

  const debouncedSearch = useDebounce(searchTerm, 500)

  const isActive = statusFilter === 'all' ? undefined : statusFilter === 'true'

  const { data, isLoading } = useDeals(debouncedSearch, isActive, fromDate, toDate)

  const deals = data?.data?.deals || []

  const sortedDeals = [...deals].sort((a, b) => {
    // Primary sort by date descending
    const dateA = new Date(a.date).getTime()
    const dateB = new Date(b.date).getTime()
    if (dateA !== dateB) return dateB - dateA
    // Secondary sort by ID descending (for same day)
    return b.id.localeCompare(a.id)
  })

  const updateFilters = useCallback(
    (updates: Record<string, string | null>) => {
      const newParams = new URLSearchParams(searchParams)
      Object.entries(updates).forEach(([key, value]) => {
        if (value && value !== 'all') newParams.set(key, value)
        else newParams.delete(key)
      })

      // Auto-reset page on any filter change (unless we are explicitly setting the page)
      if (!updates.page) {
        newParams.delete('page')
      }

      navigate(`?${newParams.toString()}`, { replace: true })
    },
    [searchParams, navigate]
  )

  const handleSearchChange = (val: string) => updateFilters({ search: val })
  const handleStatusChange = (val: string) => updateFilters({ status: val })
  const handleFromDateChange = (val: string) => updateFilters({ fromDate: val })
  const handleToDateChange = (val: string) => updateFilters({ toDate: val })
  const handlePageChange = (p: number) => updateFilters({ page: String(p) })

  const handleReset = () => {
    navigate('', { replace: true })
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <DealHeader onAdd={() => navigate('/admin/deals/add')} />

      <DealFilter
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        statusFilter={statusFilter}
        onStatusChange={handleStatusChange}
        fromDate={fromDate}
        onFromDateChange={handleFromDateChange}
        toDate={toDate}
        onToDateChange={handleToDateChange}
        onReset={handleReset}
      />

      {(() => {
        const totalCount = sortedDeals.length
        const totalPages = Math.ceil(totalCount / limit)
        const paginatedDeals = sortedDeals.slice((page - 1) * limit, page * limit)

        return (
          <>
            <DealList
              deals={paginatedDeals}
              isLoading={isLoading}
              onEdit={(id) => navigate(`/admin/deals/edit/${id}`)}
              page={page}
              limit={limit}
              totalCount={totalCount}
            />

            {totalPages > 1 && (
              <DealPagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                className="mt-6"
              />
            )}
          </>
        )
      })()}
    </div>
  )
}
