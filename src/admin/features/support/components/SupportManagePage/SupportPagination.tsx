import Pagination from '@/admin/components/shared/Pagination'

interface SupportPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function SupportPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: SupportPaginationProps) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      className={className}
    />
  )
}
