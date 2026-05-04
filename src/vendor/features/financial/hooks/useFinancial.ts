import { useQuery } from '@tanstack/react-query'
import { getFinancialStats, getPayoutDetail, getPayouts } from '../api/financial.api'

export const usePayouts = (page = 1, limit = 10, search = '', status = 'all') => {
  return useQuery({
    queryKey: ['vendor', 'payouts', page, limit, search, status],
    queryFn: () => getPayouts(page, limit),
  })
}

export const usePayoutDetail = (id: string | undefined) => {
  return useQuery({
    queryKey: ['vendor', 'payout-detail', id],
    queryFn: () => getPayoutDetail(id!),
    enabled: !!id,
  })
}

export const useFinancialStats = () => {
  return useQuery({
    queryKey: ['vendor', 'financial-stats'],
    queryFn: getFinancialStats,
  })
}
