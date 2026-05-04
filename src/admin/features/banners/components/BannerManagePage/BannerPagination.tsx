import Pagination from '@/admin/components/shared/Pagination'

interface BannerPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function BannerPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: BannerPaginationProps) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      className={className}
    />
  )
}
