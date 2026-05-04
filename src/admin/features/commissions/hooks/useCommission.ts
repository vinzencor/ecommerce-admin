import { useQuery } from '@tanstack/react-query'
import * as commissionApi from '../api/commission.api'

export const useAllCommissions = () => {
  return useQuery({
    queryKey: ['admin-commissions'],
    queryFn: commissionApi.getAllCommissions,
  })
}

export const useCommissionStats = () => {
  return useQuery({
    queryKey: ['admin-commission-stats'],
    queryFn: commissionApi.getCommissionStats,
  })
}
