import { useCallback } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useDebounce } from '@/hooks/useDebounce'
import { useOffers } from '../hooks/useOffer'
import OfferHeader from '../components/OfferManagePage/OfferHeader'
import OfferFilter from '../components/OfferManagePage/OfferFilter'
import OfferList from '../components/OfferManagePage/OfferList'
import OfferPagination from '../components/OfferManagePage/OfferPagination'
import { type OfferListResponse, type Offer } from '../api/offer.api'

export default function OfferManagePage() {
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

  const { data, isLoading } = useOffers(debouncedSearch, statusFilter, startDate, endDate)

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
  const handleStartDateChange = (val: string) => updateFilters({ fromDate: val })
  const handleEndDateChange = (val: string) => updateFilters({ toDate: val })

  const handleReset = () => {
    navigate('', { replace: true })
  }

  const handlePageChange = (p: number) => updateFilters({ page: String(p) })

  // Robust data extraction without 'any'
  const response = data as OfferListResponse | undefined
  const offersRaw = response?.data
  const offers: Offer[] = Array.isArray(offersRaw)
    ? offersRaw
    : offersRaw && typeof offersRaw === 'object' && 'offers' in offersRaw
      ? (offersRaw as { offers: Offer[] }).offers
      : []

  const totalCount = Array.isArray(offersRaw)
    ? offersRaw.length
    : offersRaw && typeof offersRaw === 'object' && 'pagination' in offersRaw
      ? (offersRaw as { pagination: { total: number } }).pagination.total
      : offers.length

  const totalPages = Math.ceil(totalCount / limit)
  const paginatedOffers = offers.slice((page - 1) * limit, page * limit)

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <OfferHeader onAdd={() => navigate('/admin/offers/add')} />

      <OfferFilter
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
      <OfferList
        onEdit={(id) => navigate(`/admin/offers/edit/${id}`)}
        offers={paginatedOffers}
        totalCount={totalCount}
        page={page}
        limit={limit}
        isLoading={isLoading}
      />

      {totalPages > 1 && (
        <OfferPagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  )
}
