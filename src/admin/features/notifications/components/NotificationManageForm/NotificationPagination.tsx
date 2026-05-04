import Pagination from '@/admin/components/shared/Pagination'

interface NotificationPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function NotificationPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: NotificationPaginationProps) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      className={className}
    />
  )
}
