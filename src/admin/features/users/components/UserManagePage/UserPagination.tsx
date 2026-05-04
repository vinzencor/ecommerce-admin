import Pagination from '@/admin/components/shared/Pagination'

interface UserPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function UserPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: UserPaginationProps) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      className={className}
    />
  )
}
