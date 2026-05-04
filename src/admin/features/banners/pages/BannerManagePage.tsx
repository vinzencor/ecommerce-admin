import { useCallback } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useDebounce } from '@/hooks/useDebounce'
import { useBanners } from '../hooks/useBanner'
import BannerHeader from '../components/BannerManagePage/BannerHeader'
import BannerFilter from '../components/BannerManagePage/BannerFilter'
import BannerList from '../components/BannerManagePage/BannerList'
import BannerPagination from '../components/BannerManagePage/BannerPagination'

export default function BannerManagePage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  // Derive filter state from URL
  const searchTerm = searchParams.get('search') || ''
  const statusFilter = searchParams.get('status') || 'all'
  const startDate = searchParams.get('fromDate') || ''
  const endDate = searchParams.get('toDate') || ''
  const page = Number(searchParams.get('page')) || 1
  const limit = 10

  const debouncedSearch = useDebounce(searchTerm, 500)

  const { data, isLoading } = useBanners(debouncedSearch, statusFilter, startDate, endDate)

  const updateFilters = useCallback(
    (updates: Record<string, string | null>) => {
      const newParams = new URLSearchParams(searchParams)
      Object.entries(updates).forEach(([key, value]) => {
        if (value && value !== 'all') newParams.set(key, value)
        else newParams.delete(key)
      })

      // If we are updating filters (not page), reset to page 1
      if (!updates.page) {
        newParams.delete('page')
      }

      navigate(`?${newParams.toString()}`, { replace: true })
    },
    [searchParams, navigate]
  )

  const handleSearchChange = (val: string) => updateFilters({ search: val })
  const handleStatusChange = (val: string) => updateFilters({ status: val })
  const handleStartDateChange = (val: string) => updateFilters({ fromDate: val })
  const handleEndDateChange = (val: string) => updateFilters({ toDate: val })

  const handleReset = () => {
    navigate('', { replace: true })
  }

  const banners = data?.data || []
  const totalCount = banners.length
  const totalPages = Math.ceil(totalCount / limit)
  const paginatedBanners = banners.slice((page - 1) * limit, page * limit)

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <BannerHeader onAdd={() => navigate('/admin/banners/add')} />

      <BannerFilter
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        statusFilter={statusFilter}
        onStatusChange={handleStatusChange}
        startDate={startDate}
        onStartDateChange={handleStartDateChange}
        endDate={endDate}
        onEndDateChange={handleEndDateChange}
        onReset={handleReset}
      />

      {/* Main List */}
      <BannerList
        banners={paginatedBanners}
        isLoading={isLoading}
        onEdit={(id) => navigate(`/admin/banners/edit/${id}`)}
        page={page}
        limit={limit}
        totalCount={totalCount}
      />

      {/* Pagination */}
      {totalPages > 1 && (
        <BannerPagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={(page) => updateFilters({ page: page.toString() })}
        />
      )}
    </div>
  )
}
