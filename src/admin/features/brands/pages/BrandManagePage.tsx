import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDebounce } from '@/hooks/useDebounce'
import { useBrands } from '../hooks/useBrands'
import BrandHeader from '../components/BrandManagePage/BrandHeader'
import BrandFilter from '../components/BrandManagePage/BrandFilter'
import BrandList from '../components/BrandManagePage/BrandList'
import BrandPagination from '../components/BrandManagePage/BrandPagination'

export default function BrandsPage() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [page, setPage] = useState(1)
  const limit = 10

  const debouncedSearch = useDebounce(searchTerm, 500)

  const { brands, loading } = useBrands(
    debouncedSearch,
    statusFilter === 'all' ? undefined : statusFilter
  )

  const handleSearchChange = (val: string) => {
    setSearchTerm(val)
    setPage(1)
  }
  const handleStatusChange = (val: string) => {
    setStatusFilter(val)
    setPage(1)
  }

  const handleReset = () => {
    setSearchTerm('')
    setStatusFilter('all')
    setPage(1)
  }

  const totalCount = brands?.length || 0
  const totalPages = Math.ceil(totalCount / limit)
  const paginatedBrands = brands.slice((page - 1) * limit, page * limit)

  // Frontend filtering as a fallback or for immediate feedback if API doesn't filter yet
  // But we use useBrands with filters, so we should trust it.
  // However, the user's previous implementation had frontend filtering.
  // Let's keep it if useBrands result is already filtered.

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20 mt-4 px-2">
      <BrandHeader onAdd={() => navigate('/admin/brands/add')} />

      <BrandFilter
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        statusFilter={statusFilter}
        onStatusChange={handleStatusChange}
        onReset={handleReset}
      />

      <BrandList
        brands={paginatedBrands}
        isLoading={loading}
        onEdit={(id) => navigate(`/admin/brands/edit/${id}`)}
        page={page}
        limit={limit}
        totalCount={totalCount}
      />

      {totalPages > 1 && (
        <BrandPagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      )}
    </div>
  )
}
