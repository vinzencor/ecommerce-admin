import Pagination from '@/admin/components/shared/Pagination'

interface SubadminPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function SubadminPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: SubadminPaginationProps) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      className={className}
    />
  )
}
