import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { commissionsApi } from '../api/commissions.api'

export function useCommissions() {
  return useQuery({
    queryKey: ['commissions', 'list'],
    queryFn: commissionsApi.getCommissions,
  })
}

export function useCommissionStats() {
  return useQuery({
    queryKey: ['commissions', 'stats'],
    queryFn: commissionsApi.getStats,
  })
}

export function useCommissionRates() {
  return useQuery({
    queryKey: ['commissions', 'rates'],
    queryFn: commissionsApi.getRates,
  })
}

export function usePayoutCommission() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => commissionsApi.markAsPaid(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['commissions'] })
    },
  })
}
