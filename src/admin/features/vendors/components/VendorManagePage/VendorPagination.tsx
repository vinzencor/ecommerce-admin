import Pagination from '@/admin/components/shared/Pagination'

interface VendorPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function VendorPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: VendorPaginationProps) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      className={className}
    />
  )
}
