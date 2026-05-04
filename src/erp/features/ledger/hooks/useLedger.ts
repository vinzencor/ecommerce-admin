import { useQuery } from '@tanstack/react-query'
import { ledgerApi } from '../api/ledger.api'

export function useLedgerEntries() {
  return useQuery({
    queryKey: ['ledger', 'entries'],
    queryFn: ledgerApi.getLedgerEntries,
  })
}
