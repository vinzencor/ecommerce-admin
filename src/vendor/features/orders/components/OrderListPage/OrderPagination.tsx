import Pagination from '@/vendor/components/shared/Pagination'

interface OrderPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function OrderPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: OrderPaginationProps) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      className={className}
    />
  )
}
