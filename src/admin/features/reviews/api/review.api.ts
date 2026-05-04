import api from '@/lib/axios'

export interface Review {
  id: string
  productId: string
  userId: string
  userName: string
  productName: string
  rating: number
  comment: string
  isActive: boolean
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | string
  createdAt: string
  userAvatar?: string
  images: string[]
  isPurchased: boolean
}

export interface ReviewStats {
  totalReviews: number
  averageRating: number
  pendingReviews: number
  pendingApprovals: number
  approvedReviews: number
}



export const getAllReviews = async () => {
  const response = await api.get('/admin/reviews/all')
  return response.data
}

export const getReviewStats = async () => {
  const response = await api.get('/admin/reviews/stats')
  return response.data
}

export const updateReviewStatus = async (id: string, status: string) => {
  const response = await api.patch(`/admin/reviews/${id}/status`, { status })
  return response.data
}

export const deleteReview = async (id: string) => {
  const response = await api.delete(`/admin/reviews/${id}`)
  return response.data
}
