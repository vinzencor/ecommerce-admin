import Pagination from '@/admin/components/shared/Pagination'

interface VariantPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function VariantPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: VariantPaginationProps) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      className={className}
    />
  )
}
