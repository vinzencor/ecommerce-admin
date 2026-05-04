import api from '@/lib/axios'

export interface Coupon {
  id: string
  code: string
  discountType: 'PERCENTAGE' | 'FLAT'
  discountValue: number
  minOrderAmount: number | null
  maxDiscountAmount: number | null
  startDate: string
  endDate: string
  usageLimit: number | null
  usedCount: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface CouponListResponse {
  success: boolean
  message: string
  data: {
    coupons: Coupon[]
    pagination: {
      total: number
      page: number
      limit: number
    }
  }
}

export const getCoupons = async (
  page?: number,
  limit?: number,
  search?: string,
  isActive?: string | boolean,
  fromDate?: string,
  toDate?: string
): Promise<CouponListResponse> => {
  const params = new URLSearchParams()
  if (page) params.append('page', page.toString())
  if (limit) params.append('limit', limit.toString())
  if (search) params.append('search', search)
  if (isActive !== undefined && isActive !== 'all') {
    params.append('isActive', isActive.toString())
  }
  if (fromDate) params.append('fromDate', fromDate)
  if (toDate) params.append('toDate', toDate)

  const response = await api.get(`/coupans?${params.toString()}`)
  return response.data
}

export const getCouponById = async (id: string) => {
  const response = await api.get(`/coupans/${id}`)
  return response.data
}

export const createCoupon = async (data: Partial<Coupon>) => {
  const response = await api.post('/coupans', data)
  return response.data
}

export const updateCoupon = async (id: string, data: Partial<Coupon>) => {
  const response = await api.patch(`/coupans/${id}`, data)
  return response.data
}

export const deleteCoupon = async (id: string) => {
  const response = await api.delete(`/coupans/${id}`)
  return response.data
}

export const toggleCouponStatus = async (id: string, isActive: boolean) => {
  const response = await api.patch(`/coupans/toggle-status/${id}`, { isActive })
  return response.data
}
