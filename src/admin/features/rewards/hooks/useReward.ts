import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as rewardApi from '../api/reward.api'
import { toast } from 'sonner'

export const useAllRewards = () => {
  return useQuery({
    queryKey: ['admin-rewards'],
    queryFn: () => rewardApi.getAllRewards(),
  })
}


export const useGrantReward = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: rewardApi.grantReward,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-rewards'] })
      toast.success('Reward granted successfully')
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to grant reward')
    }
  })
}
