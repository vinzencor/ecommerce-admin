import Pagination from '@/admin/components/shared/Pagination'

interface BrandPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function BrandPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: BrandPaginationProps) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      className={className}
    />
  )
}
