import Pagination from '@/admin/components/shared/Pagination'

interface CommissionPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function CommissionPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: CommissionPaginationProps) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      className={className}
    />
  )
}
