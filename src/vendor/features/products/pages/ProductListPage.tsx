import { useState } from 'react'
import ProductStats from '../components/ProductListPage/ProductStats'
import ProductFilter from '../components/ProductListPage/ProductFilter'
import ProductList from '../components/ProductListPage/ProductList'
import ProductPagination from '../components/ProductListPage/ProductPagination'

import { useProducts, useProductActions } from '../hooks/useProduct'
import TableSkeleton, { type SkeletonColumn } from '@/vendor/components/shared/TableSkeleton'
import { useDebounce } from '@/hooks/useDebounce'
import ProductHeader from '../components/ProductListPage/ProductHeader'

const productColumns: SkeletonColumn[] = [
  { label: 'SL', type: 'number', headClassName: 'w-16 pl-6' },
  { label: 'Product', type: 'image' },
  { label: 'Category', type: 'badge' },
  { label: 'Price', type: 'text' },
  { label: 'Stock', type: 'text' },
  { label: 'Status', type: 'badge' },
  { label: 'Action', type: 'action', headClassName: 'w-16 pr-6' },
]

export default function ProductListPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryId, setCategoryId] = useState('all')
  const [isActive, setIsActive] = useState('all')
  const [page, setPage] = useState(1)
  const limit = 20

  const debouncedSearch = useDebounce(searchTerm, 500)

  const isActiveBool = isActive === 'all' ? undefined : isActive === 'true'
  const categoryIdValue = categoryId === 'all' ? '' : categoryId

  const { data, isLoading } = useProducts(
    page,
    limit,
    debouncedSearch,
    categoryIdValue,
    isActiveBool
  )
  const { toggleStatus } = useProductActions()

  const products = data?.data?.products || []
  const pagination = data?.data?.pagination

  const handleToggleStatus = (id: string, isActive: boolean) => {
    toggleStatus.mutate({ id, isActive })
  }

  const handleSearchChange = (val: string) => {
    setSearchTerm(val)
    setPage(1)
  }

  const handleCategoryChange = (val: string) => {
    setCategoryId(val)
    setPage(1)
  }

  const handleStatusChange = (val: string) => {
    setIsActive(val)
    setPage(1)
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <ProductHeader />
      <ProductFilter
        searchTerm={searchTerm}
        setSearchTerm={handleSearchChange}
        categoryId={categoryId}
        setCategoryId={handleCategoryChange}
        isActive={isActive}
        setIsActive={handleStatusChange}
      />
      <ProductStats />

      {isLoading ? (
        <TableSkeleton columns={productColumns} rows={limit} />
      ) : (
        <ProductList
          products={products}
          totalCount={pagination?.total || 0}
          page={page}
          limit={limit}
          onToggleStatus={handleToggleStatus}
          isToggling={toggleStatus.isPending}
          togglingId={toggleStatus.variables?.id || null}
        />
      )}

      {products.length > 0 && pagination && pagination.total > limit && (
        <ProductPagination
          currentPage={page}
          totalPages={Math.ceil(pagination.total / limit)}
          onPageChange={setPage}
        />
      )}
    </div>
  )
}
