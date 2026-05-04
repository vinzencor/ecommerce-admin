import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import {
  type Coupon,
  getCoupons,
  getCouponById,
  createCoupon,
  updateCoupon,
  deleteCoupon,
  toggleCouponStatus,
} from '../api/coupon.api'

export const useCoupons = (
  page?: number,
  limit?: number,
  search?: string,
  isActive?: string | boolean,
  fromDate?: string,
  toDate?: string
) => {
  return useQuery({
    queryKey: ['coupons', page, limit, search, isActive, fromDate, toDate],
    queryFn: () => getCoupons(page, limit, search, isActive, fromDate, toDate),
  })
}

export const useCouponDetail = (id: string | undefined) => {
  return useQuery({
    queryKey: ['coupon', id],
    queryFn: () => getCouponById(id!),
    enabled: !!id,
  })
}

interface ApiError {
  response?: {
    data?: {
      message?: string
    }
  }
}

export const useCreateCoupon = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createCoupon,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['coupons'] })
      toast.success('Coupon created successfully')
    },
    onError: (error: ApiError) => {
      toast.error(error.response?.data?.message || 'Failed to create coupon')
    },
  })
}

export const useUpdateCoupon = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Coupon> }) => updateCoupon(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['coupons'] })
      toast.success('Coupon updated successfully')
    },
    onError: (error: ApiError) => {
      toast.error(error.response?.data?.message || 'Failed to update coupon')
    },
  })
}

export const useDeleteCoupon = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteCoupon,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['coupons'] })
      toast.success('Coupon deleted successfully')
    },
    onError: (error: ApiError) => {
      toast.error(error.response?.data?.message || 'Failed to delete coupon')
    },
  })
}

export const useToggleCouponStatus = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      toggleCouponStatus(id, isActive),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['coupons'] })
      toast.success('Coupon status updated successfully')
    },
    onError: (error: ApiError) => {
      toast.error(error.response?.data?.message || 'Failed to update status')
    },
  })
}
