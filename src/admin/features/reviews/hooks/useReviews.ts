import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import * as reviewApi from '../api/review.api'

export const useReviews = () => {
  return useQuery({
    queryKey: ['reviews'],
    queryFn: reviewApi.getAllReviews,
  })
}

export const useReviewStats = () => {
  return useQuery({
    queryKey: ['review-stats'],
    queryFn: reviewApi.getReviewStats,
  })
}

export const useUpdateReviewStatus = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => 
      reviewApi.updateReviewStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews'] })
      queryClient.invalidateQueries({ queryKey: ['review-stats'] })
      toast.success(`Review status updated successfully`)
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to update status')
    }
  })
}

export const useDeleteReview = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => reviewApi.deleteReview(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews'] })
      queryClient.invalidateQueries({ queryKey: ['review-stats'] })
      toast.success('Review deleted successfully')
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to delete review')
    }
  })
}
