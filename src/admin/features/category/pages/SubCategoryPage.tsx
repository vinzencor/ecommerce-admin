import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import SubCategoryHeader from '../components/SubCategoryPage/SubCategoryHeader'
import SubCategoryList from '../components/SubCategoryPage/SubCategoryList'
import SubCategoryFilter from '../components/SubCategoryPage/SubCategoryFilter'
import SubCategoryPagination from '../components/SubCategoryPage/SubCategoryPagination'
import { useSubCategories, useToggleSubCategoryStatus } from '../hooks/useSubCategory'
import { useDebounce } from '@/hooks/useDebounce'

export default function SubCategoryPage() {
  const navigate = useNavigate()
  const [page, setPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const limit = 10

  const debouncedSearch = useDebounce(searchTerm, 500)

  // Map status filter to isActive boolean or undefined
  const isActive =
    statusFilter === 'active' ? true : statusFilter === 'inactive' ? false : undefined

  const { data, isLoading, isError } = useSubCategories(page, limit, debouncedSearch, isActive)
  const toggleStatus = useToggleSubCategoryStatus()

  const categories = data?.data?.categories ?? []
  const pagination = data?.data?.pagination

  const handleAdd = () => navigate('/admin/sub-categories/add')

  const handleEdit = (id: string) => navigate(`/admin/sub-categories/edit/${id}`)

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
      <SubCategoryHeader onAdd={handleAdd} />

      <SubCategoryFilter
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

      <SubCategoryList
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
        <SubCategoryPagination
          currentPage={page}
          totalPages={Math.ceil(pagination.total / limit)}
          onPageChange={setPage}
        />
      )}
    </div>
  )
}
