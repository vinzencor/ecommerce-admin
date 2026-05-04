import Pagination from '@/admin/components/shared/Pagination'

interface TitleCategoryPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function TitleCategoryPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: TitleCategoryPaginationProps) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      className={className}
    />
  )
}
