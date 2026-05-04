import { ChevronLeft, ChevronRight } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface PaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function Pagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: PaginationProps) {
  if (totalPages <= 1) return null

  const handlePageChange = (page: number | string) => {
    const pageNumber = Number(page)
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      onPageChange(pageNumber)
    }
  }

  function getPageRange(currentPage: number, totalPages: number, visiblePages: number = 5) {
    const half = Math.floor(visiblePages / 2)

    let start = Math.max(1, currentPage - half)
    const end = Math.min(totalPages, start + visiblePages - 1)

    if (end - start + 1 < visiblePages) {
      start = Math.max(1, end - visiblePages + 1)
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i)
  }

  const pages = getPageRange(currentPage, totalPages, 5)

  return (
    <div
      className={cn(
        'flex flex-col lg:flex-row items-center justify-between gap-4 pt-4 text-sm',
        className
      )}
    >
      {/* Left side: Spacing to help center navigation on large screens */}
      <div className="flex-1 hidden lg:flex" />

      {/* Center: Navigation buttons and Page numbers */}
      <div className="flex items-center gap-2 order-1 lg:order-2">
        <Button
          variant="outline"
          size="sm"
          disabled={currentPage === 1}
          onClick={() => handlePageChange(currentPage - 1)}
          className="flex items-center gap-1"
        >
          <ChevronLeft className="size-4" />
          <span className="hidden xs:inline">Previous</span>
        </Button>

        {/* Page Numbers */}
        <div className="flex items-center gap-1 mx-1">
          {pages.map((page) => (
            <Button
              key={page}
              size="icon-sm"
              variant={page === currentPage ? 'default' : 'ghost'}
              className={cn('h-8 w-8', page === currentPage ? '' : 'text-muted-foreground')}
              onClick={() => handlePageChange(page)}
            >
              {String(page).padStart(2, '0')}
            </Button>
          ))}
        </div>

        <Button
          variant="outline"
          size="sm"
          disabled={currentPage === totalPages}
          onClick={() => handlePageChange(currentPage + 1)}
          className="flex items-center gap-1"
        >
          <span className="hidden xs:inline">Next</span>
          <ChevronRight className="size-4" />
        </Button>
      </div>

      {/* Right side: Page info and Jump to Menu */}
      <div className="flex-1 flex items-center justify-center lg:justify-end gap-6 text-muted-foreground order-2 lg:order-3">
        <span>
          Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
        </span>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline">Go to page:</span>
          <Select value={String(currentPage)} onValueChange={handlePageChange}>
            <SelectTrigger className="h-8 w-17.5 text-xs">
              <SelectValue placeholder={currentPage} />
            </SelectTrigger>
            <SelectContent side="top">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <SelectItem key={page} value={String(page)}>
                  {page}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}
