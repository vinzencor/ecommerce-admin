import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { walletsApi, type WithdrawalRequest } from '../api/wallets.api'

export function useWallets() {
  return useQuery({
    queryKey: ['erp_wallets', 'list'],
    queryFn: walletsApi.getWallets,
  })
}

export function useWalletStats() {
  return useQuery({
    queryKey: ['erp_wallets', 'stats'],
    queryFn: walletsApi.getStats,
  })
}

export function useWalletTransactions(vendorId: string | undefined) {
  return useQuery({
    queryKey: ['erp_wallets', 'transactions', vendorId],
    queryFn: () => walletsApi.getWalletTransactions(vendorId!),
    enabled: !!vendorId,
  })
}

export function useWithdrawalRequests() {
  return useQuery({
    queryKey: ['erp_wallets', 'withdrawals'],
    queryFn: walletsApi.getWithdrawalRequests,
  })
}

export function useApproveWithdrawal() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (requestId: string) => walletsApi.approveWithdrawal(requestId),
    onSuccess: (approved) => {
      queryClient.setQueryData(
        ['erp_wallets', 'withdrawals'],
        (old: WithdrawalRequest[] | undefined) => {
          if (!old) return old
          return old.map((r: WithdrawalRequest) => (r.id === approved.id ? approved : r))
        }
      )
      queryClient.invalidateQueries({ queryKey: ['erp_wallets', 'stats'] })
      queryClient.invalidateQueries({ queryKey: ['erp_wallets', 'list'] })
    },
  })
}
