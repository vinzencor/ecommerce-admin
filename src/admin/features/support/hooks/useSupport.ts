import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as supportApi from '../api/support.api'
import { toast } from 'sonner'

export const useSupportTickets = () => {
  return useQuery({
    queryKey: ['support-tickets'],
    queryFn: supportApi.getAllTickets,
  })
}

export const useSupportTicketDetails = (id: string) => {
  return useQuery({
    queryKey: ['support-ticket', id],
    queryFn: () => supportApi.getTicketDetails(id),
    enabled: !!id,
  })
}

export const useUpdateTicketStatus = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => 
      supportApi.updateTicketStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['support-tickets'] })
      queryClient.invalidateQueries({ queryKey: ['support-ticket'] })
      toast.success('Ticket status updated')
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to update status')
    }
  })
}

export const useReplyToTicket = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, message }: { id: string; message: string }) => 
      supportApi.replyToTicket(id, message),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['support-ticket', variables.id] })
      toast.success('Reply sent')
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to send reply')
    }
  })
}
