import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { refundsApi, type RefundRequest } from '../api/refunds.api'

export function useRefunds() {
  return useQuery({
    queryKey: ['erp_refunds', 'list'],
    queryFn: refundsApi.getRefunds,
  })
}

export function useRefundStats() {
  return useQuery({
    queryKey: ['erp_refunds', 'stats'],
    queryFn: refundsApi.getRefundStats,
  })
}

export function useProcessRefund() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ requestId, action }: { requestId: string; action: 'APPROVE' | 'REJECT' }) =>
      refundsApi.processRefund(requestId, action),
    onSuccess: (processed) => {
      queryClient.setQueryData(['erp_refunds', 'list'], (old: RefundRequest[] | undefined) => {
        if (!old) return old
        return old.map((r: RefundRequest) => (r.id === processed.id ? processed : r))
      })
      queryClient.invalidateQueries({ queryKey: ['erp_refunds', 'stats'] })
    },
  })
}
