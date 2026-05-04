export interface Review {
  id: string
  userName: string
  userAvatar?: string
  rating: number
  comment: string
  productName: string
  productId?: string
  status: 'APPROVED' | 'PENDING' | 'REJECTED'
  createdAt: string
}

export interface ReviewStats {
  averageRating: number
  totalReviews: number
  pendingReviews: number
  activeReviews: number
  ratingDistribution: {
    star: number
    count: number
  }[]
}

export const getVendorReviews = async (): Promise<{ data: Review[] }> => {
  // Mock data aligned with Admin portal
  return {
    data: [
      {
        id: '1',
        userName: 'John Doe',
        userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
        rating: 5,
        comment: 'Amazing product! The quality exceeded my expectations. Shipping was fast too.',
        productName: 'Premium Wireless Headphones',
        productId: 'PRD-9921',
        status: 'APPROVED',
        createdAt: '2024-03-20T10:00:00Z',
      },
      {
        id: '2',
        userName: 'Sarah Smith',
        userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
        rating: 4,
        comment: 'Very good quality, but the packaging could be better.',
        productName: 'Ergonomic Office Chair',
        productId: 'PRD-8820',
        status: 'PENDING',
        createdAt: '2024-03-18T14:30:00Z',
      },
      {
        id: '3',
        userName: 'Michael Brown',
        userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
        rating: 5,
        comment: 'Perfect fit and very stylish. I get compliments all the time.',
        productName: 'Minimalist Leather Watch',
        productId: 'PRD-7719',
        status: 'APPROVED',
        createdAt: '2024-03-15T09:15:00Z',
      },
      {
        id: '4',
        userName: 'Emily Davis',
        userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
        rating: 3,
        comment: 'It works as advertised, but it feels a bit lightweight for the price.',
        productName: 'Smart Water Bottle',
        productId: 'PRD-6618',
        status: 'REJECTED',
        createdAt: '2024-03-12T16:45:00Z',
      },
    ],
  }
}

export const getVendorReviewById = async (id: string): Promise<{ data: Review }> => {
  const reviews = await getVendorReviews()
  const review = reviews.data.find((r) => r.id === id)
  if (!review) throw new Error('Review not found')
  return { data: review }
}

export const getVendorReviewStats = async (): Promise<{ data: ReviewStats }> => {
  return {
    data: {
      averageRating: 4.25,
      totalReviews: 4,
      pendingReviews: 1,
      activeReviews: 2,
      ratingDistribution: [
        { star: 5, count: 2 },
        { star: 4, count: 1 },
        { star: 3, count: 1 },
        { star: 2, count: 0 },
        { star: 1, count: 0 },
      ],
    },
  }
}

export const updateReviewStatus = async (id: string, status: Review['status']) => {
  return { success: true, id, status }
}

export const deleteReview = async (id: string) => {
  return { success: true, id }
}
