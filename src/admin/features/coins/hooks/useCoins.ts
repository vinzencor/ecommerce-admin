import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { getCoinRewardSettings, updateCoinRewardSettings } from '../api/coin.api'
import type { CoinRewardSettings } from '../api/coin.api'

const COIN_KEY = 'coin-rewards'

interface ApiError {
  response?: {
    data?: {
      message?: string
    }
  }
}

export function useCoinRewardSettings() {
  return useQuery({
    queryKey: [COIN_KEY, 'settings'],
    queryFn: () => getCoinRewardSettings(),
  })
}

export function useUpdateCoinRewardSettings() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Partial<CoinRewardSettings>) => updateCoinRewardSettings(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [COIN_KEY, 'settings'] })
      toast.success('Coin reward settings updated successfully')
    },
    onError: (error: unknown) => {
      const message =
        (error as ApiError)?.response?.data?.message || 'Failed to update coin reward settings'
      toast.error(message)
    },
  })
}
