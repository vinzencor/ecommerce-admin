import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import {
  getVendors,
  getVendorById,
  updateVendorStatus,
  updateVendorAccountStatus,
  updateVendorProfile,
  toggleVendorFavorite,
  getVendorStats,
  createVendorAdmin,
  // type Vendor,
  type VendorFilters,
} from '../api/vendors.api'
import { toast } from 'sonner'

const getErrorMessage = (error: unknown, defaultMessage: string) => {
  if (axios.isAxiosError(error) && error.response?.data?.message) {
    return error.response.data.message
  }
  if (error instanceof Error) {
    return error.message
  }
  return defaultMessage
}

const VENDOR_KEY = 'vendors'
const VENDOR_STATS_KEY = 'vendor-stats'

export function useVendors(filters?: VendorFilters) {
  return useQuery({
    queryKey: [VENDOR_KEY, filters],
    queryFn: () => getVendors(filters),
  })
}

export function useVendorById(id: string | undefined) {
  return useQuery({
    queryKey: [VENDOR_KEY, id],
    queryFn: () => getVendorById(id!),
    enabled: !!id,
  })
}

export function useUpdateVendorStatus() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      id,
      status,
      rejectionReason,
    }: {
      id: string
      status: string
      rejectionReason?: string
    }) => updateVendorStatus(id, status, rejectionReason),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [VENDOR_KEY] })
      toast.success(data.message || 'Vendor status updated successfully')
    },
    onError: (error: unknown) => {
      toast.error(getErrorMessage(error, 'Failed to update vendor status'))
    },
  })
}

export function useUpdateVendorAccountStatus() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      updateVendorAccountStatus(id, isActive),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [VENDOR_KEY] })
      toast.success(data.message || 'Vendor account status updated')
    },
    onError: (error: unknown) => {
      toast.error(getErrorMessage(error, 'Failed to update account status'))
    },
  })
}

export function useUpdateVendorProfile() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: FormData }) => updateVendorProfile(id, data),

    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: [VENDOR_KEY] })
      queryClient.invalidateQueries({
        queryKey: [VENDOR_KEY, variables.id],
      })

      toast.success(data?.message || 'Vendor updated successfully')
    },

    onError: (error: unknown) => {
      if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error('Failed to update vendor')
      }
    },
  })
}

export function useToggleVendorFavorite() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => toggleVendorFavorite(id),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [VENDOR_KEY] })
      toast.success(data.message || 'Vendor favorite status updated')
    },
    onError: (error: unknown) => {
      toast.error(getErrorMessage(error, 'Failed to update favorite status'))
    },
  })
}

export function useVendorStats() {
  return useQuery({
    queryKey: [VENDOR_STATS_KEY],
    queryFn: getVendorStats,
  })
}

export function useCreateVendor() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (formData: FormData) => createVendorAdmin(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [VENDOR_KEY] })
      toast.success('Vendor created successfully!')
    },
    onError: (error: unknown) => {
      toast.error(getErrorMessage(error, 'Failed to create vendor'))
    },
  })
}

export function useUpdateVendor() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, formData }: { id: string; formData: FormData }) =>
      updateVendorProfile(id, formData),

    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [VENDOR_KEY] })
      queryClient.invalidateQueries({ queryKey: [VENDOR_KEY, data?.id] })

      toast.success(data.message || 'Vendor updated successfully!')
    },

    onError: (error: unknown) => {
      toast.error(getErrorMessage(error, 'Failed to update vendor'))
    },
  })
}
