import Pagination from '@/vendor/components/shared/Pagination'

interface ProductPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function ProductPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: ProductPaginationProps) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      className={className}
    />
  )
}
