import { useState, useCallback } from 'react'
import { AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import TestimonialHeader from '../components/TestimonialManagePage/TestimonialHeader'
import TestimonialFilter from '../components/TestimonialManagePage/TestimonialFilter'
import TestimonialList from '../components/TestimonialManagePage/TestimonialList'
import TestimonialPagination from '../components/TestimonialManagePage/TestimonialPagination'
import {
  useTestimonials,
  useUpdateTestimonialStatus,
  useDeleteTestimonial,
} from '../hooks/useTestimonials'
import { useNavigate } from 'react-router-dom'
import DeleteConfirmationModal from '@/admin/components/shared/DeleteConfirmationModal'

export default function TestimonialPage() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [ratingFilter, setRatingFilter] = useState('all')
  const [page, setPage] = useState(1)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [testimonialToDelete, setTestimonialToDelete] = useState<string | null>(null)
  const limit = 10

  const { data, isLoading, isError } = useTestimonials({
    search: searchTerm,
    status: statusFilter,
    rating: ratingFilter,
    page,
    limit,
  })

  const { mutate: updateStatus } = useUpdateTestimonialStatus()
  const { mutate: deleteTestimonial, isPending: isDeleting } = useDeleteTestimonial()

  const handleSearchChange = useCallback((val: string) => {
    setSearchTerm(val)
    setPage(1)
  }, [])

  const handleStatusChange = useCallback((val: string) => {
    setStatusFilter(val)
    setPage(1)
  }, [])

  const handleRatingChange = useCallback((val: string) => {
    setRatingFilter(val)
    setPage(1)
  }, [])

  const handleReset = () => {
    setSearchTerm('')
    setStatusFilter('all')
    setRatingFilter('all')
    setPage(1)
  }

  const handleDeleteClick = (id: string) => {
    setTestimonialToDelete(id)
    setIsDeleteModalOpen(true)
  }

  const handleConfirmDelete = () => {
    if (testimonialToDelete) {
      deleteTestimonial(testimonialToDelete, {
        onSuccess: () => {
          setIsDeleteModalOpen(false)
          setTestimonialToDelete(null)
        },
      })
    }
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-gray-500 bg-white rounded-2xl border border-gray-100 shadow-sm m-6">
        <AlertCircle size={48} className="mb-4 text-red-500 opacity-50" />
        <p className="text-xl font-bold text-gray-900">Failed to load testimonials</p>
        <p className="text-sm text-gray-500 mb-6">
          There was an error fetching the testimonials list.
        </p>
        <Button
          onClick={() => window.location.reload()}
          variant="outline"
          className="rounded-xl font-bold px-8"
        >
          Retry
        </Button>
      </div>
    )
  }

  const testimonials = data?.data?.testimonials || []
  const pagination = data?.data?.pagination

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-700">
      {/* Header */}
      <TestimonialHeader />

      {/* Filters */}
      <TestimonialFilter
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        statusFilter={statusFilter}
        onStatusChange={handleStatusChange}
        ratingFilter={ratingFilter}
        onRatingChange={handleRatingChange}
        onReset={handleReset}
      />

      {/* List */}
      <TestimonialList
        testimonials={testimonials}
        isLoading={isLoading}
        onToggleStatus={(id: string, status: 'active' | 'inactive') => updateStatus({ id, status })}
        onDelete={handleDeleteClick}
        onEdit={(id) => navigate(`/admin/testimonials/edit/${id}`)}
        page={page}
        limit={limit}
        totalCount={pagination?.total || 0}
      />

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <TestimonialPagination
          currentPage={page}
          totalPages={pagination.totalPages}
          onPageChange={setPage}
        />
      )}

      {/* Delete Modal */}
      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        loading={isDeleting}
        title="Delete Testimonial?"
        description="Are you sure you want to delete this testimonial? This action cannot be undone."
      />
    </div>
  )
}
