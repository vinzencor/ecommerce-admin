import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getRefunds, getRefundById, updateRefundStatus } from '../api/refund.api'
import { toast } from 'sonner'
import type { RefundStatus } from '../api/refund.api'

export const useRefunds = (page = 1, limit = 10, search = '', status = 'all') => {
  return useQuery({
    queryKey: ['refunds', page, limit, search, status],
    queryFn: () => getRefunds(page, limit, search, status),
  })
}

export const useRefundDetails = (id?: string) => {
  return useQuery({
    queryKey: ['refund', id],
    queryFn: () => (id ? getRefundById(id) : null),
    enabled: !!id,
  })
}

export const useRefundActions = () => {
  const queryClient = useQueryClient()

  const updateStatus = useMutation({
    mutationFn: ({ id, status }: { id: string; status: RefundStatus }) =>
      updateRefundStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['refunds'] })
      queryClient.invalidateQueries({ queryKey: ['refund'] })
      toast.success('Refund status updated successfully')
    },
    onError: () => {
      toast.error('Failed to update refund status')
    },
  })

  return {
    updateStatus,
    isPending: updateStatus.isPending,
  }
}
