import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import TitleCategoryHeader from '../components/TitleCategoryPage/TitleCategoryHeader'
import TitleCategoryList from '../components/TitleCategoryPage/TitleCategoryList'
import TitleCategoryFilter from '../components/TitleCategoryPage/TitleCategoryFilter'
import TitleCategoryPagination from '../components/TitleCategoryPage/TitleCategoryPagination'
import { useTitleCategories, useToggleCategoryStatus } from '../hooks/useTitleCategory'
import { useDebounce } from '@/hooks/useDebounce'

export default function TitleCategoryPage() {
  const navigate = useNavigate()
  const [page, setPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const limit = 10

  const debouncedSearch = useDebounce(searchTerm, 500)

  // Map status filter to isActive boolean or undefined
  const isActive =
    statusFilter === 'active' ? true : statusFilter === 'inactive' ? false : undefined

  const { data, isLoading, isError } = useTitleCategories(page, limit, debouncedSearch, isActive)
  const toggleStatus = useToggleCategoryStatus()

  const categories = data?.data?.categories ?? []
  const pagination = data?.data?.pagination

  const handleAdd = () => navigate('/admin/categories/add')

  const handleEdit = (id: string) => navigate(`/admin/categories/edit/${id}`)

  const handleToggle = (id: string) => {
    toggleStatus.mutate(id, {
      onSuccess: () => toast.success('Status updated successfully'),
      onError: () => toast.error('Failed to update status'),
    })
  }

  const handleReset = () => {
    setSearchTerm('')
    setStatusFilter('all')
    setPage(1)
  }

  return (
    <div className="mx-auto min-h-screen animate-in fade-in duration-500 pb-10">
      <TitleCategoryHeader onAdd={handleAdd} />

      <TitleCategoryFilter
        searchTerm={searchTerm}
        setSearchTerm={(val) => {
          setSearchTerm(val)
          setPage(1) // Reset to first page on search
        }}
        statusFilter={statusFilter}
        setStatusFilter={(val) => {
          setStatusFilter(val)
          setPage(1) // Reset to first page on filter change
        }}
        onReset={handleReset}
      />

      <TitleCategoryList
        categories={categories}
        isLoading={isLoading}
        isError={isError}
        onEdit={handleEdit}
        onToggle={handleToggle}
        isToggling={toggleStatus.isPending}
        togglingId={toggleStatus.variables ?? null}
        totalCount={pagination?.total || 0}
        limit={limit}
        page={page}
      />

      {pagination && pagination.total > limit && (
        <TitleCategoryPagination
          currentPage={page}
          totalPages={Math.ceil(pagination.total / limit)}
          onPageChange={setPage}
        />
      )}
    </div>
  )
}
