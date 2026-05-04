import Pagination from '@/admin/components/shared/Pagination'

interface CouponPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function CouponPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: CouponPaginationProps) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      className={className}
    />
  )
}
