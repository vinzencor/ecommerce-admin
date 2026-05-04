import Pagination from '@/admin/components/shared/Pagination'

interface MainCategoryPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function MainCategoryPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: MainCategoryPaginationProps) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      className={className}
    />
  )
}
