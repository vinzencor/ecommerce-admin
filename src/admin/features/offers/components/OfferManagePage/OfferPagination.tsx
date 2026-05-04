import Pagination from '@/admin/components/shared/Pagination'

interface OfferPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function OfferPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: OfferPaginationProps) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      className={className}
    />
  )
}
