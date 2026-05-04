import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import VariantHeader from '../components/VariantManagePage/VariantHeader'
import VariantFilter from '../components/VariantManagePage/VariantFilter'
import VariantList from '../components/VariantManagePage/VariantList'
import VariantPagination from '../components/VariantManagePage/VariantPagination'
import { useVariants, useToggleVariantStatus } from '../hooks/useVariant'

export default function VariantManagePage() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [page, setPage] = useState(1)
  const [debouncedSearch, setDebouncedSearch] = useState('')

  // Debounce search term to avoid excessive API calls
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

  const toggleStatus = useToggleVariantStatus()

  useEffect(() => {
    if (isError) {
      toast.error('Failed to load variants data')
    }
  }, [isError])

  const variants = data?.data?.variants ?? []
  const pagination = data?.data?.pagination
  const totalPages = pagination ? Math.ceil(pagination.total / pagination.limit) : 1

  const handleAdd = () => navigate('/admin/variants/add')
  const handleEdit = (id: string) => navigate(`/admin/variants/edit/${id}`)

  const handleToggle = (id: string, isActive: boolean) => {
    toggleStatus.mutate(
      { id, isActive: !isActive },
      {
        onSuccess: () => toast.success('Status updated successfully'),
        onError: () => toast.error('Failed to update status'),
      }
    )
  }

  const handleReset = () => {
    setSearchTerm('')
    setStatusFilter('all')
    setPage(1)
  }

  return (
    <div className="mx-auto min-h-screen animate-in fade-in duration-500 pb-10">
      <VariantHeader onAdd={handleAdd} />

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
        onEdit={handleEdit}
        onToggle={handleToggle}
        isToggling={toggleStatus.isPending}
        togglingId={toggleStatus.variables?.id ?? null}
        totalCount={pagination?.total || 0}
        limit={10}
        page={page}
      />

      {totalPages > 1 && (
        <VariantPagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      )}
    </div>
  )
}
