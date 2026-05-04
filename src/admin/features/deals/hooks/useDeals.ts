import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as dealApi from '../api/deal.api'
import { toast } from 'sonner'
import { AxiosError } from 'axios'

interface ApiErrorData {
  message?: string
}

export const useDeals = (search = '', isActive?: boolean, fromDate?: string, toDate?: string) => {
  return useQuery({
    queryKey: ['deals', { search, isActive, fromDate, toDate }],
    queryFn: () => dealApi.getDeals(search, isActive, fromDate, toDate),
  })
}

export const useTodayDeal = () => {
  return useQuery({
    queryKey: ['deals', 'today'],
    queryFn: dealApi.getTodayDeal,
  })
}

export const useDealActions = () => {
  const queryClient = useQueryClient()

  const createDealMutation = useMutation({
    mutationFn: dealApi.createDeal,
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['deals'] })
      toast.success(res.message || 'Deal scheduled successfully')
    },
    onError: (error: unknown) => {
      const axiosError = error as AxiosError<ApiErrorData>
      toast.error(axiosError?.response?.data?.message || 'Failed to schedule deal')
    },
  })

  const updateDealMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<dealApi.CreateDealData> }) =>
      dealApi.updateDeal(id, data),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['deals'] })
      queryClient.invalidateQueries({ queryKey: ['deals', 'today'] })
      toast.success(res.message || 'Deal updated successfully')
    },
    onError: (error: unknown) => {
      const axiosError = error as AxiosError<ApiErrorData>
      toast.error(axiosError?.response?.data?.message || 'Failed to update deal')
    },
  })

  const deleteDealMutation = useMutation({
    mutationFn: dealApi.deleteDeal,
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['deals'] })
      toast.success(res.message || 'Deal deleted successfully')
    },
    onError: (error: unknown) => {
      const axiosError = error as AxiosError<ApiErrorData>
      toast.error(axiosError?.response?.data?.message || 'Failed to delete deal')
    },
  })

  const toggleStatusMutation = useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      dealApi.toggleDealStatus(id, isActive),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['deals'] })
      toast.success(res.message || 'Status updated')
    },
    onError: (error: unknown) => {
      const axiosError = error as AxiosError<ApiErrorData>
      toast.error(axiosError?.response?.data?.message || 'Failed to update status')
    },
  })

  return {
    createDeal: createDealMutation,
    updateDeal: updateDealMutation,
    deleteDeal: deleteDealMutation,
    toggleStatus: toggleStatusMutation,
  }
}
