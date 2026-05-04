import Pagination from '@/admin/components/shared/Pagination'

interface PayoutPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function PayoutPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: PayoutPaginationProps) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      className={className}
    />
  )
}
