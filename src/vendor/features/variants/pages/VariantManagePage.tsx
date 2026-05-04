import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import VariantHeader from '../components/VariantManagePage/VariantHeader'
import VariantFilter from '../components/VariantManagePage/VariantFilter'
import VariantList from '../components/VariantManagePage/VariantList'
import Pagination from '@/vendor/components/shared/Pagination'
import { useVariants } from '../hooks/useVariant'

export default function VariantManagePage() {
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

  const { data, isLoading, isError } = useVariants({
    search: debouncedSearch,
    page,
    limit: 10,
    isActive: statusFilter === 'all' ? undefined : statusFilter === 'active',
  })

  useEffect(() => {
    if (isError) {
      toast.error('Failed to load variants data')
    }
  }, [isError])

  const variants = data?.data?.variants ?? []
  const pagination = data?.data?.pagination
  const totalPages = pagination ? Math.ceil(pagination.total / pagination.limit) : 1

  const handleReset = () => {
    setSearchTerm('')
    setStatusFilter('all')
    setPage(1)
  }

  return (
    <div className="mx-auto min-h-screen animate-in fade-in duration-500 pb-10">
      <VariantHeader />

      <VariantFilter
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

      <VariantList
        variants={variants}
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
