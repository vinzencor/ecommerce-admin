import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import {
  getBanners,
  getBannerById,
  createBanner,
  updateBanner,
  deleteBanner,
  toggleBannerStatus,
} from '../api/banner.api'

import type { CreateBannerData } from '../api/banner.api'

interface ApiError {
  response?: {
    data?: {
      message?: string
    }
  }
}

const BANNER_KEY = 'banners'

//  GET ALL
export function useBanners(
  search?: string,
  isActive?: string | boolean,
  fromDate?: string,
  toDate?: string
) {
  return useQuery({
    queryKey: [BANNER_KEY, search, isActive, fromDate, toDate],
    queryFn: () => getBanners(search, isActive, fromDate, toDate),
  })
}

//  GET BY ID
export function useBannerDetail(id: string | undefined) {
  return useQuery({
    queryKey: [BANNER_KEY, id],
    queryFn: () => getBannerById(id!),
    enabled: !!id,
  })
}

//  ACTIONS
export function useBannerActions() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  // CREATE
  const createMutation = useMutation({
    mutationFn: (data: CreateBannerData | FormData) => createBanner(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [BANNER_KEY] })
      toast.success('Banner created successfully')
      navigate('/admin/banners')
    },
    onError: (error: unknown) => {
      const message =
        typeof error === 'object' && error !== null && 'response' in error
          ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (error as any)?.response?.data?.message
          : undefined
      toast.error(message || 'Failed to create banner')
    },
  })

  // UPDATE
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CreateBannerData> | FormData }) =>
      updateBanner(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [BANNER_KEY] })
      queryClient.invalidateQueries({ queryKey: [BANNER_KEY, 'detail'] })
      toast.success('Banner updated successfully')
      navigate('/admin/banners')
    },
    onError: (error: unknown) => {
      const message =
        typeof error === 'object' && error !== null && 'response' in error
          ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (error as any)?.response?.data?.message
          : undefined
      toast.error(message || 'Failed to update banner')
    },
  })

  // TOGGLE STATUS
  const toggleStatusMutation = useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      toggleBannerStatus(id, isActive),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [BANNER_KEY] })
      toast.success('Status updated successfully')
    },
    onError: (error: unknown) => {
      const message =
        typeof error === 'object' && error !== null && 'response' in error
          ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (error as any)?.response?.data?.message
          : undefined
      toast.error(message || 'Failed to update status')
    },
  })

  // DELETE
  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteBanner(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [BANNER_KEY] })
      toast.success('Banner deleted successfully')
    },
    onError: (error: unknown) => {
      const message = (error as ApiError)?.response?.data?.message
      toast.error(message || 'Failed to delete banner')
    },
  })

  return {
    createBanner: createMutation,
    updateBanner: updateMutation,
    toggleStatus: toggleStatusMutation,
    deleteBanner: deleteMutation,

    // global loading
    isPending: createMutation.isPending || updateMutation.isPending || deleteMutation.isPending,
  }
}
