import Pagination from '@/admin/components/shared/Pagination'

interface RefundPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function RefundPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: RefundPaginationProps) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      className={className}
    />
  )
}
