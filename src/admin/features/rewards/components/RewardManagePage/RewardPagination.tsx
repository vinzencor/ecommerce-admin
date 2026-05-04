import Pagination from '@/admin/components/shared/Pagination'

interface RewardPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function RewardPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: RewardPaginationProps) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      className={className}
    />
  )
}
