import { useState, useMemo } from 'react'
import ReviewHeader from '../components/ReviewPage/ReviewHeader'
import ReviewStats from '../components/ReviewPage/ReviewStats'
import ReviewFilter from '../components/ReviewPage/ReviewFilter'
import ReviewList from '../components/ReviewPage/ReviewList'
import {
  useVendorReviews,
  useVendorReviewStats,
  useUpdateReviewStatus,
  useDeleteReview,
} from '../hooks/useReviews'

export default function ReviewPage() {
  const { data: reviewsData, isLoading: isReviewsLoading } = useVendorReviews()
  const { data: statsData, isLoading: isStatsLoading } = useVendorReviewStats()
  const { mutate: updateStatus } = useUpdateReviewStatus()
  const { mutate: deleteReview } = useDeleteReview()

  const [searchTerm, setSearchTerm] = useState('')
  const [status, setStatus] = useState('all')
  const [rating, setRating] = useState('all')
  const [page, setPage] = useState(1)
  const limit = 10

  const filteredReviews = useMemo(() => {
    let result = Array.isArray(reviewsData?.data) ? reviewsData.data : []

    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase()
      result = result.filter(
        (r) =>
          r.userName.toLowerCase().includes(lowerSearch) ||
          r.productName.toLowerCase().includes(lowerSearch) ||
          r.comment.toLowerCase().includes(lowerSearch)
      )
    }

    if (status !== 'all') {
      result = result.filter((r) => r.status === status)
    }

    if (rating !== 'all') {
      result = result.filter((r) => r.rating === parseInt(rating))
    }

    return result
  }, [reviewsData, searchTerm, status, rating])

  const paginatedReviews = useMemo(() => {
    return filteredReviews.slice((page - 1) * limit, page * limit)
  }, [filteredReviews, page, limit])

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-700 pb-20 px-8">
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

      <ReviewStats stats={statsData?.data} isLoading={isStatsLoading} />

      <ReviewList
        reviews={paginatedReviews}
        isLoading={isReviewsLoading}
        onUpdateStatus={(id, status) => updateStatus({ id, status })}
        onDelete={(id) => deleteReview(id)}
        page={page}
        limit={limit}
        totalCount={filteredReviews.length}
      />

      {filteredReviews.length > limit && (
        <div className="flex items-center justify-between px-2 text-gray-400">
          <p className="text-[10px] font-black uppercase tracking-widest leading-none">
            Showing {(page - 1) * limit + 1} to {Math.min(page * limit, filteredReviews.length)} of{' '}
            {filteredReviews.length} reviews
          </p>
          <div className="flex gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-4 py-2 bg-white border border-gray-100 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-50 disabled:opacity-50 transition-all transition-colors"
            >
              Prev
            </button>
            <button
              disabled={page * limit >= filteredReviews.length}
              onClick={() => setPage((p) => p + 1)}
              className="px-4 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-black disabled:opacity-50 transition-all transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
