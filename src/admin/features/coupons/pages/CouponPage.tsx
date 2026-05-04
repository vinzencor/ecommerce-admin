import { useCallback } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useCoupons, useDeleteCoupon, useToggleCouponStatus } from '../hooks/useCoupons'
import { type Coupon, type CouponListResponse } from '../api/coupon.api'
import TableSkeleton from '@/admin/components/shared/TableSkeleton'
import { useDebounce } from '@/hooks/useDebounce'

import CouponHeader from '../components/CouponPage/CouponHeader'
import CouponFilter from '../components/CouponPage/CouponFilter'
import CouponList from '../components/CouponPage/CouponList'
import CouponStats from '../components/CouponPage/CouponStats'
import CouponPagination from '../components/CouponPagination'

export default function CouponPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  // Derive state from URL
  const searchTerm = searchParams.get('search') || ''
  const statusFilter = searchParams.get('status') || 'all'
  const startDate = searchParams.get('fromDate') || ''
  const endDate = searchParams.get('toDate') || ''
  const page = parseInt(searchParams.get('page') || '1', 10)
  const limit = 10

  const debouncedSearch = useDebounce(searchTerm, 500)

  const { data, isLoading } = useCoupons(
    page,
    limit,
    debouncedSearch,
    statusFilter,
    startDate,
    endDate
  )
  const deleteMutation = useDeleteCoupon()
  const toggleMutation = useToggleCouponStatus()

  // Robust data extraction with proper typing
  const response = data as CouponListResponse | undefined
  const coupons = response?.data?.coupons || []
  const pagination = response?.data?.pagination

  const updateFilters = useCallback(
    (updates: Record<string, string | null>) => {
      const newParams = new URLSearchParams(searchParams)
      Object.entries(updates).forEach(([key, value]) => {
        if (value && value !== 'all') newParams.set(key, value)
        else newParams.delete(key)
      })
      // Reset to page 1 on filter change unless specifically setting page
      if (!updates.page) newParams.delete('page')
      navigate(`?${newParams.toString()}`, { replace: true })
    },
    [searchParams, navigate]
  )

  const handleSearchChange = (val: string) => updateFilters({ search: val })
  const handleStatusChange = (val: string) => updateFilters({ status: val })
  const handleStartDateChange = (val: string) => updateFilters({ fromDate: val })
  const handleEndDateChange = (val: string) => updateFilters({ toDate: val })
  const setPage = (p: number) => {
    updateFilters({ page: p.toString() })
  }

  const handleReset = () => {
    navigate('', { replace: true })
  }

  const handleToggleStatus = (id: string, isActive: boolean) => {
    toggleMutation.mutate({ id, isActive })
  }

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id)
  }

  // Calculate some basic stats from current page
  const stats = {
    couponsCount: pagination?.total || 0,
    activeCount: coupons.filter((c: Coupon) => c.isActive).length,
    totalUsed: coupons.reduce((acc: number, c: Coupon) => acc + c.usedCount, 0),
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <CouponHeader />

      <CouponFilter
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

      <CouponStats
        couponsCount={stats.couponsCount}
        activeCount={stats.activeCount}
        totalUsed={stats.totalUsed}
        isLoading={isLoading}
      />

      {isLoading ? (
        <TableSkeleton
          columns={[
            { label: 'SL', type: 'number' },
            { label: 'Code', type: 'text' },
            { label: 'Discount', type: 'text' },
            { label: 'Usage', type: 'text' },
            { label: 'Validity', type: 'text' },
            { label: 'Status', type: 'text' },
            { label: 'Action', type: 'action' },
          ]}
          rows={limit}
        />
      ) : (
        <CouponList
          coupons={coupons}
          onToggleStatus={handleToggleStatus}
          onDelete={handleDelete}
          isToggling={toggleMutation.isPending}
          togglingId={toggleMutation.variables?.id || null}
          isDeleting={deleteMutation.isPending}
          totalCount={pagination?.total || 0}
          page={page}
          limit={limit}
        />
      )}

      {/* Pagination */}
      {coupons.length > 0 && pagination && pagination.total > limit && (
        <CouponPagination
          currentPage={page}
          totalPages={Math.ceil(pagination.total / limit)}
          onPageChange={setPage}
        />
      )}
    </div>
  )
}
