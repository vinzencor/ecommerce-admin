import { ledgerApi } from '../../ledger/api/ledger.api'

export interface FinancialSnapshot {
  id: string
  date: string
  revenue: number
  cogs: number
  expenses: number
  profit: number
}

export interface ExpenseCategory {
  id: string
  name: string
  description?: string
}

export interface FinanceStats {
  totalRevenue: number
  totalExpenses: number
  totalCOGS: number
  netProfit: number
  revenueTrend: number // percentage
  profitTrend: number // percentage
  expenseCategories: { name: string; value: number }[]
}

// Mock Data
export const MOCK_STATS: FinanceStats = {
  totalRevenue: 154250.75,
  totalExpenses: 42100.0,
  totalCOGS: 68500.25,
  netProfit: 43650.5,
  revenueTrend: 12.5,
  profitTrend: 8.2,
  expenseCategories: [
    { name: 'Rent', value: 15000 },
    { name: 'Marketing', value: 12000 },
    { name: 'Salaries', value: 10000 },
    { name: 'Utilities', value: 3000 },
    { name: 'Others', value: 2100 },
  ],
}

export const MOCK_SNAPSHOTS: FinancialSnapshot[] = [
  { id: 'S-1', date: '2024-03-01', revenue: 5000, cogs: 3000, expenses: 1000, profit: 1000 },
  { id: 'S-2', date: '2024-03-02', revenue: 6200, cogs: 3500, expenses: 1100, profit: 1600 },
  { id: 'S-3', date: '2024-03-03', revenue: 4800, cogs: 2800, expenses: 950, profit: 1050 },
  { id: 'S-4', date: '2024-03-04', revenue: 7500, cogs: 4200, expenses: 1200, profit: 2100 },
  { id: 'S-5', date: '2024-03-05', revenue: 8100, cogs: 4500, expenses: 1300, profit: 2300 },
]

export const financeApi = {
  getStats: async (): Promise<FinanceStats> => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_STATS), 500))
  },
  getSnapshots: async (): Promise<FinancialSnapshot[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_SNAPSHOTS), 500))
  },
  getLedgerEntries: ledgerApi.getLedgerEntries,
}
