import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import CategoryHeader from '../components/CategoryHeader'
import CategoryFilter from '../components/CategoryFilter'
import CategoryList from '../components/CategoryList'
import Pagination from '@/vendor/components/shared/Pagination'
import { useTitleCategories } from '../hooks/useCategories'

export default function TitleCategoryPage() {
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

  const { data, isLoading, isError } = useTitleCategories({
    search: debouncedSearch,
    page,
    limit: 10,
    status: statusFilter,
  })

  useEffect(() => {
    if (isError) {
      toast.error('Failed to load title categories')
    }
  }, [isError])

  const categories = data?.data?.categories ?? []
  const pagination = data?.data?.pagination
  const totalPages = pagination ? Math.ceil(pagination.total / pagination.limit) : 1

  return (
    <div className="mx-auto min-h-screen animate-in fade-in duration-500 pb-10">
      <CategoryHeader
        title="Title Categories"
        subtitle="Manage your store's main product title categories"
      />

      <CategoryFilter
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
        onReset={() => {
          setSearchTerm('')
          setStatusFilter('all')
          setPage(1)
        }}
        placeholder="Search title categories (e.g. Fashion)..."
      />

      <CategoryList
        categories={categories}
        isLoading={isLoading}
        isError={isError}
        totalCount={pagination?.total || 0}
        limit={10}
        page={page}
        level="TITLE"
      />

      {totalPages > 1 && (
        <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      )}
    </div>
  )
}
