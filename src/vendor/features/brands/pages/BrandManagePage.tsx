import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import BrandHeader from '../components/BrandManagePage/BrandHeader'
import BrandFilter from '../components/BrandManagePage/BrandFilter'
import BrandList from '../components/BrandManagePage/BrandList'
import Pagination from '@/vendor/components/shared/Pagination'
import { useBrands } from '../hooks/useBrands'

export default function BrandManagePage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [page, setPage] = useState(1)
  const [debouncedSearch, setDebouncedSearch] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm)
    }, 500)
    return () => clearTimeout(timer)
  }, [searchTerm])

  const { data, isLoading, isError } = useBrands({
    search: debouncedSearch,
    page,
    limit: 10,
    status: statusFilter,
  })

  useEffect(() => {
    if (isError) {
      toast.error('Failed to load brands data')
    }
  }, [isError])

  const brands = data?.data?.brands ?? []
  const pagination = data?.data?.pagination
  const totalPages = pagination ? Math.ceil(pagination.total / pagination.limit) : 1

  const handleReset = () => {
    setSearchTerm('')
    setStatusFilter('all')
    setPage(1)
  }

  return (
    <div className="mx-auto min-h-screen animate-in fade-in duration-500 pb-10">
      <BrandHeader />

      <BrandFilter
        searchTerm={searchTerm}
        setSearchTerm={(val) => {
          setSearchTerm(val)
          setPage(1)
        }}
        statusFilter={statusFilter}
        setStatusFilter={(val) => {
          setStatusFilter(val)
          setPage(1)
        }}
        onReset={handleReset}
      />

      <BrandList
        brands={brands}
        isLoading={isLoading}
        isError={isError}
        totalCount={pagination?.total || 0}
        limit={10}
        page={page}
      />

      {totalPages > 1 && (
        <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      )}
    </div>
  )
}
