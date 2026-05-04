import Pagination from '@/admin/components/shared/Pagination'

interface ReturnPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function ReturnPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: ReturnPaginationProps) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      className={className}
    />
  )
}
