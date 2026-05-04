import { useQuery } from '@tanstack/react-query'
import { financeApi } from '../api/finance.api'

export function useFinanceStats() {
  return useQuery({
    queryKey: ['finance', 'stats'],
    queryFn: financeApi.getStats,
  })
}

export function useLedgerEntries() {
  return useQuery({
    queryKey: ['finance', 'ledger'],
    queryFn: financeApi.getLedgerEntries,
  })
}

export function useFinanceSnapshots() {
  return useQuery({
    queryKey: ['finance', 'snapshots'],
    queryFn: financeApi.getSnapshots,
  })
}
