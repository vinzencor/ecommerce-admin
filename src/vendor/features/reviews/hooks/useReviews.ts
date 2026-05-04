import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getVendorReviews,
  getVendorReviewStats,
  updateReviewStatus,
  deleteReview,
  type Review,
} from '../api/review.api'
import { toast } from 'sonner'

export const useVendorReviews = () => {
  return useQuery({
    queryKey: ['vendor-reviews'],
    queryFn: getVendorReviews,
  })
}

export const useVendorReviewStats = () => {
  return useQuery({
    queryKey: ['vendor-review-stats'],
    queryFn: getVendorReviewStats,
  })
}

export const useUpdateReviewStatus = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: Review['status'] }) =>
      updateReviewStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vendor-reviews'] })
      queryClient.invalidateQueries({ queryKey: ['vendor-review-stats'] })
      toast.success('Review status updated successfully')
    },
    onError: () => {
      toast.error('Failed to update review status')
    },
  })
}

export const useDeleteReview = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteReview,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vendor-reviews'] })
      queryClient.invalidateQueries({ queryKey: ['vendor-review-stats'] })
      toast.success('Review deleted successfully')
    },
    onError: () => {
      toast.error('Failed to delete review')
    },
  })
}
