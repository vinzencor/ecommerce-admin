import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as payoutApi from '../api/payout.api'
import { toast } from 'sonner'

export const useAllPayouts = () => {
  return useQuery({
    queryKey: ['admin-payouts'],
    queryFn: payoutApi.getAllPayouts,
  })
}

export const useProcessPayout = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status, transactionId }: { id: string; status: string; transactionId?: string }) => 
      payoutApi.processPayout(id, { status, transactionId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-payouts'] })
      toast.success('Payout processed successfully')
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to process payout')
    }
  })
}
