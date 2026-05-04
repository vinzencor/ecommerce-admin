import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getReturnRequests, getReturnById, updateReturnStatus } from '../api/return.api'

export const useReturns = () => {
  return useQuery({
    queryKey: ['returns'],
    queryFn: getReturnRequests,
  })
}

export const useReturnDetail = (id: string | undefined) => {
  return useQuery({
    queryKey: ['return', id],
    queryFn: () => getReturnById(id!),
    enabled: !!id,
  })
}

export const useReturnActions = () => {
  const queryClient = useQueryClient()

  const updateMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => 
      updateReturnStatus(id, status),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['return', variables.id] })
      queryClient.invalidateQueries({ queryKey: ['returns'] })
    },
  })

  return {
    updateStatus: updateMutation
  }
}
