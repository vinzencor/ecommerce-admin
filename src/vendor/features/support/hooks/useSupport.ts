import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getVendorTickets, createSupportTicket } from '../api/support.api'
import { toast } from 'sonner'

export const useVendorTickets = () => {
  return useQuery({
    queryKey: ['vendor-tickets'],
    queryFn: getVendorTickets,
  })
}

export const useCreateTicket = (onSuccess?: () => void) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createSupportTicket,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vendor-tickets'] })
      toast.success('Support ticket created successfully')
      if (onSuccess) onSuccess()
    },
    onError: () => {
      toast.error('Failed to create support ticket')
    },
  })
}
