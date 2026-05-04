import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getReturnOptions, addReturnOption, updateReturnOption } from '../api/return-options.api'

export const useReturnOptions = (search = '') => {
  return useQuery({
    queryKey: ['return-options', search],
    queryFn: () => getReturnOptions(search),
  })
}

export const useAddReturnOption = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ reason, isActive }: { reason: string; isActive: boolean }) =>
      addReturnOption(reason, isActive),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['return-options'] })
    },
  })
}

export const useUpdateReturnOption = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, reason, isActive }: { id: string; reason: string; isActive: boolean }) =>
      updateReturnOption(id, reason, isActive),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['return-options'] })
    },
  })
}
