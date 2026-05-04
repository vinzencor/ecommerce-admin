import Pagination from '@/admin/components/shared/Pagination'

interface SubCategoryPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function SubCategoryPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: SubCategoryPaginationProps) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      className={className}
    />
  )
}
