import Pagination from '@/vendor/components/shared/Pagination'

interface ExpiryPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function ExpiryPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: ExpiryPaginationProps) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      className={className}
    />
  )
}
