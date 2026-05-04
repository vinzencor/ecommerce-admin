import Pagination from '@/admin/components/shared/Pagination'

interface DealPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function DealPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: DealPaginationProps) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      className={className}
    />
  )
}
