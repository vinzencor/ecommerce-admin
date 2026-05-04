import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as refundApi from '../api/refund.api'
import { toast } from 'sonner'

export const useAllRefunds = () => {
  return useQuery({
    queryKey: ['admin-refunds'],
    queryFn: refundApi.getAllRefunds,
  })
}

export const useProcessRefund = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => 
      refundApi.processRefund(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-refunds'] })
      toast.success('Refund processed successfully')
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to process refund')
    }
  })
}
