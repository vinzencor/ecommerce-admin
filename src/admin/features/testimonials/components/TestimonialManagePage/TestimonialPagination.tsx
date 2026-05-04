import Pagination from '@/admin/components/shared/Pagination'

interface TestimonialPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function TestimonialPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: TestimonialPaginationProps) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      className={className}
    />
  )
}
