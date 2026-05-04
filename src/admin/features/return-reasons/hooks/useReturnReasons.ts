import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as returnReasonApi from '../api/returnReason.api'
import { toast } from 'sonner'

export const useReturnReasons = (type?: string, isActive?: boolean) => {
  return useQuery({
    queryKey: ['return-reasons', { type, isActive }],
    queryFn: () => returnReasonApi.getReturnReasons(type, isActive),
  })
}

export const useReturnReasonActions = () => {
  const queryClient = useQueryClient()

  const createMutation = useMutation({
    mutationFn: returnReasonApi.createReturnReason,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['return-reasons'] })
      toast.success('Reason added successfully')
    },
    onError: () => toast.error('Failed to add reason'),
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<returnReasonApi.ReturnReason> }) =>
      returnReasonApi.updateReturnReason(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['return-reasons'] })
      toast.success('Reason updated successfully')
    },
    onError: () => toast.error('Failed to update reason'),
  })

  const deleteMutation = useMutation({
    mutationFn: returnReasonApi.deleteReturnReason,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['return-reasons'] })
      toast.success('Reason deleted successfully')
    },
    onError: () => toast.error('Failed to delete reason'),
  })

  return {
    createReason: createMutation,
    updateReason: updateMutation,
    deleteReason: deleteMutation,
  }
}
