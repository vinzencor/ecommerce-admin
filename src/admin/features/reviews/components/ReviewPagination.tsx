import Pagination from '@/admin/components/shared/Pagination'

interface ReviewPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function ReviewPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: ReviewPaginationProps) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      className={className}
    />
  )
}
