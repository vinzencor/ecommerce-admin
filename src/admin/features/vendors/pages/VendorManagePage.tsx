import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Store,
  UserPlus,
  Users,
  CheckCircle,
  XCircle,
  Clock,
  Calendar,
  AlertCircle,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import VendorFilter from '../components/VendorManagePage/VendorFilter'
import VendorList from '../components/VendorManagePage/VendorList'
import VendorPagination from '../components/VendorManagePage/VendorPagination'
import { useVendors, useUpdateVendorAccountStatus, useVendorStats } from '../hooks/useVendors'

export default function VendorManagePage() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [activeFilter, setActiveFilter] = useState('all')
  const [favoriteOnly, setFavoriteOnly] = useState(false)
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [page, setPage] = useState(1)
  const limit = 20

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm)
      setPage(1) // Reset page on search change
    }, 500)
    return () => clearTimeout(timer)
  }, [searchTerm])

  const {
    data: vendorsDataResponse,
    isLoading,
    isError,
  } = useVendors({
    search: debouncedSearch || undefined,
    isApproved: statusFilter !== 'all' ? statusFilter : undefined,
    isActive: activeFilter === 'active' ? true : activeFilter === 'inactive' ? false : undefined,
    isFavourite: favoriteOnly ? true : undefined,
    startDate: startDate || undefined,
    endDate: endDate || undefined,
    page,
    limit,
  })

  const vendors = vendorsDataResponse?.data?.vendors || []
  const pagination = vendorsDataResponse?.data?.pagination

  const { data: statsData, isLoading: isStatsLoading } = useVendorStats()
  const {
    mutate: toggleAccountStatus,
    isPending: isTogglingAccount,
    variables: toggleVariables,
  } = useUpdateVendorAccountStatus()

  const handleStatusFilterChange = (val: string) => {
    setStatusFilter(val)
    setPage(1)
  }

  const handleActiveFilterChange = (val: string) => {
    setActiveFilter(val)
    setPage(1)
  }

  const handleFavoriteOnlyChange = (val: boolean) => {
    setFavoriteOnly(val)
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

  useEffect(() => {
    if (statsData) {
      console.log('Vendor Stats Data:', statsData)
    }
  }, [statsData])

  const handleReset = () => {
    setSearchTerm('')
    setDebouncedSearch('')
    setStatusFilter('all')
    setActiveFilter('all')
    setFavoriteOnly(false)
    setStartDate('')
    setEndDate('')
    setPage(1)
  }

  const handleToggleAccountStatus = (id: string, isActive: boolean) => {
    toggleAccountStatus({ id, isActive })
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-gray-500 bg-white rounded-2xl border border-gray-100 shadow-sm m-6">
        <AlertCircle size={48} className="mb-4 text-red-500 opacity-50" />
        <p className="text-xl font-bold text-gray-900">Failed to load vendors</p>
        <p className="text-sm text-gray-500 mb-6">There was an error fetching the vendor list.</p>
        <Button
          onClick={() => window.location.reload()}
          variant="outline"
          className="rounded-xl font-bold px-8"
        >
          Retry
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-1">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gray-900 rounded-2xl shadow-lg shadow-gray-200">
            <Store className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Vendor Management</h1>
            <p className="text-gray-500 font-medium text-sm">
              Oversee and support your platform vendors
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Date Range Filter */}
          <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-xl px-3 h-12 shadow-sm shrink-0">
            <Calendar size={14} className="text-gray-400 mr-1" />
            <input
              type="date"
              className="bg-transparent border-none text-gray-600 font-bold text-xs focus:outline-none focus:ring-0 w-[95px] p-0"
              title="Start Date"
              value={startDate}
              onChange={(e) => handleStartDateChange(e.target.value)}
            />
            <span className="text-gray-300 font-medium">-</span>
            <input
              type="date"
              className="bg-transparent border-none text-gray-600 font-bold text-xs focus:outline-none focus:ring-0 w-[95px] p-0"
              title="End Date"
              value={endDate}
              onChange={(e) => handleEndDateChange(e.target.value)}
            />
          </div>

          <Button
            onClick={() => navigate('/admin/vendors/add')}
            className="h-12 px-6 bg-gray-900 hover:bg-black text-white font-bold rounded-xl shadow-[0_8px_20px_rgba(0,0,0,0.1)] transition-all active:scale-[0.98]"
          >
            <UserPlus size={18} className="mr-2" />
            Add New Vendor
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {isStatsLoading
          ? Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm animate-pulse"
              >
                <div className="h-3 w-20 bg-gray-100 rounded mb-4" />
                <div className="flex items-end gap-2">
                  <div className="h-8 w-16 bg-gray-100 rounded" />
                  <div className="h-3 w-12 bg-gray-100 rounded mb-1" />
                </div>
              </div>
            ))
          : [
              {
                label: 'Total Vendors',
                value: (statsData?.totalVendors ?? '0').toString(),
                icon: Users,
                trend: 'All time',
                color: 'gray',
              },
              {
                label: 'Approved Vendors',
                value: (statsData?.approvedVendors ?? '0').toString(),
                icon: CheckCircle,
                trend: 'Verified',
                color: 'green',
              },
              {
                label: 'Rejected Vendors',
                value: (statsData?.rejectedVendors ?? '0').toString(),
                icon: XCircle,
                trend: 'Not eligible',
                color: 'red',
              },
              {
                label: 'Pending Vendors',
                value: (statsData?.pendingVendors ?? '0').toString(),
                icon: Clock,
                trend: 'Needs action',
                color: 'amber',
              },
            ].map((stat, idx) => {
              const Icon = stat.icon
              return (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden group hover:border-gray-900/10 transition-colors"
                >
                  <div
                    className={`absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity`}
                  >
                    <Icon size={64} />
                  </div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                    {stat.label}
                  </p>
                  <div className="flex items-end gap-2">
                    <p className={`text-2xl font-bold text-gray-900`}>{stat.value}</p>
                    <p className={`text-[10px] font-bold mb-1 text-${stat.color}-600`}>
                      {stat.trend}
                    </p>
                  </div>
                </div>
              )
            })}
      </div>

      {/* Filters */}
      <VendorFilter
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        statusFilter={statusFilter}
        setStatusFilter={handleStatusFilterChange}
        activeFilter={activeFilter}
        setActiveFilter={handleActiveFilterChange}
        favoriteOnly={favoriteOnly}
        setFavoriteOnly={handleFavoriteOnlyChange}
        onReset={handleReset}
      />

      {/* List */}
      <VendorList
        vendors={vendors}
        isLoading={isLoading}
        onToggleAccountStatus={handleToggleAccountStatus}
        isToggling={isTogglingAccount}
        togglingId={toggleVariables?.id ?? null}
      />

      {/* Pagination */}
      {vendors.length > 0 && pagination && pagination.total > limit && (
        <VendorPagination
          currentPage={page}
          totalPages={Math.ceil(pagination.total / limit)}
          onPageChange={setPage}
        />
      )}
    </div>
  )
}
