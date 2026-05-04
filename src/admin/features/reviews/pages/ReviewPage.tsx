import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import ReviewHeader from '../components/ReviewHeader'
import ReviewStatsCards from '../components/ReviewStats'
import ReviewFilter from '../components/ReviewFilter'
import ReviewList from '../components/ReviewList'
import ReviewPagination from '../components/ReviewPagination'
import {
  useReviews,
  useReviewStats,
  useUpdateReviewStatus,
  useDeleteReview,
} from '../hooks/useReviews'
import type { Review, ReviewStats } from '../api/review.api'
import DeleteConfirmationModal from '@/admin/components/shared/DeleteConfirmationModal'

export default function ReviewPage() {
  const navigate = useNavigate()
  const { data: reviewsData, isLoading: isReviewsLoading } = useReviews()
  const { data: statsData, isLoading: isStatsLoading } = useReviewStats()
  const updateStatusMutation = useUpdateReviewStatus()
  const deleteMutation = useDeleteReview()

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [reviewToDelete, setReviewToDelete] = useState<string | null>(null)

  // Filter States
  const [searchTerm, setSearchTerm] = useState('')
  const [status, setStatus] = useState('all')
  const [rating, setRating] = useState('all')
  const [page, setPage] = useState(1)
  const limit = 5

  const handleViewDetails = (review: Review) => {
    navigate(`/admin/reviews/${review.id}`)
  }

  const handleUpdateStatus = (id: string, status: Review['status']) => {
    updateStatusMutation.mutate({ id, status })
  }

  const handleDelete = (id: string) => {
    setReviewToDelete(id)
    setIsDeleteModalOpen(true)
  }

  const handleConfirmDelete = () => {
    if (reviewToDelete) {
      deleteMutation.mutate(reviewToDelete, {
        onSuccess: () => {
          setIsDeleteModalOpen(false)
          setReviewToDelete(null)
        },
      })
    }
  }

  // Filter Logic
  const filteredReviews = useMemo(() => {
    let result = Array.isArray(reviewsData?.data) ? reviewsData.data : []

    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase()
      result = result.filter(
        (r: any) =>
          r.userName?.toLowerCase().includes(lowerSearch) ||
          r.productName?.toLowerCase().includes(lowerSearch) ||
          r.comment?.toLowerCase().includes(lowerSearch)
      )
    }

    if (status !== 'all') {
      result = result.filter((r: any) => r.status === status)
    }

    if (rating !== 'all') {
      result = result.filter((r: any) => r.rating === parseInt(rating))
    }

    return result
  }, [reviewsData, searchTerm, status, rating])


  return (
    <div className=" mx-auto space-y-8 animate-in fade-in duration-500 pb-20 ">
      <ReviewHeader />

      <ReviewFilter
        searchTerm={searchTerm}
        setSearchTerm={(val) => {
          setSearchTerm(val)
          setPage(1)
        }}
        status={status}
        setStatus={(val) => {
          setStatus(val)
          setPage(1)
        }}
        rating={rating}
        setRating={(val) => {
          setRating(val)
          setPage(1)
        }}
      />

      <ReviewStatsCards
        stats={statsData?.data as ReviewStats | undefined}
        isLoading={isStatsLoading}
      />

      {(() => {
        const totalCount = filteredReviews.length
        const totalPages = Math.ceil(totalCount / limit)
        const paginatedReviews = filteredReviews.slice((page - 1) * limit, page * limit)

        return (
          <>
            <ReviewList
              reviews={paginatedReviews}
              isLoading={isReviewsLoading}
              onView={handleViewDetails}
              onUpdateStatus={handleUpdateStatus}
              onDelete={handleDelete}
              page={page}
              limit={limit}
              totalCount={totalCount}
            />

            {totalPages > 1 && (
              <ReviewPagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
                className="mt-6"
              />
            )}
          </>
        )
      })()}

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        loading={deleteMutation.isPending}
        title="Delete Review Permanent?"
        description="Are you sure you want to permanently delete this review? This action cannot be undone."
      />
    </div>
  )
}
