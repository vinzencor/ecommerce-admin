import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getVendorCommissions,
  updateCommissionRate,
  getAvailableVendors,
  addCommissionRate,
} from '../api/commission.api'

export const useVendorCommissions = (search = '', vendorFilter = 'all') => {
  return useQuery({
    queryKey: ['vendor-commissions', search, vendorFilter],
    queryFn: () => getVendorCommissions(search, vendorFilter),
  })
}

export const useAvailableVendors = () => {
  return useQuery({
    queryKey: ['available-vendors'],
    queryFn: getAvailableVendors,
  })
}

export const useUpdateCommission = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ vendorId, percentage }: { vendorId: string; percentage: number }) =>
      updateCommissionRate(vendorId, percentage),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vendor-commissions'] })
    },
  })
}

export const useAddCommission = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ vendorId, percentage }: { vendorId: string; percentage: number }) =>
      addCommissionRate(vendorId, percentage),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vendor-commissions'] })
    },
  })
}
