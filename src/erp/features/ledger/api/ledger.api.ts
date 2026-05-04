export interface LedgerEntry {
  id: string
  date: string
  type: 'REVENUE' | 'EXPENSE' | 'COGS' | 'COMMISSION' | 'REFUND'
  amount: number
  referenceId: string // orderId or expenseId
  description: string
  status: 'COMPLETED' | 'PENDING' | 'CANCELLED'
}

export const MOCK_LEDGER_ENTRIES: LedgerEntry[] = [
  {
    id: 'L-1001',
    date: '2024-03-24T10:30:00Z',
    type: 'REVENUE',
    amount: 1250.5,
    referenceId: 'ORD-8821',
    description: 'Order Payment - Premium Sneakers',
    status: 'COMPLETED',
  },
  {
    id: 'L-1002',
    date: '2024-03-24T09:15:00Z',
    type: 'COGS',
    amount: -750.0,
    referenceId: 'ORD-8821',
    description: 'Cost of Goods - Premium Sneakers',
    status: 'COMPLETED',
  },
  {
    id: 'L-1003',
    date: '2024-03-23T14:20:00Z',
    type: 'EXPENSE',
    amount: -2500.0,
    referenceId: 'EXP-441',
    description: 'Monthly Warehouse Rent',
    status: 'COMPLETED',
  },
  {
    id: 'L-1004',
    date: '2024-03-23T11:00:00Z',
    type: 'COMMISSION',
    amount: -125.0,
    referenceId: 'ORD-8820',
    description: 'Affiliate Commission - Marketing Partner',
    status: 'COMPLETED',
  },
  {
    id: 'L-1005',
    date: '2024-03-22T16:45:00Z',
    type: 'REFUND',
    amount: -450.0,
    referenceId: 'ORD-8799',
    description: 'Customer Refund - Sizing Issue',
    status: 'COMPLETED',
  },
]

export const ledgerApi = {
  getLedgerEntries: async (): Promise<LedgerEntry[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_LEDGER_ENTRIES), 500))
  },
}
