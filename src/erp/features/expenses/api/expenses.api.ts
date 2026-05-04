export interface Expense {
  id: string
  date: string
  category: string
  description: string
  amount: number
  paymentMethod: 'CASH' | 'BANK_TRANSFER' | 'CREDIT_CARD' | 'UPI'
  status: 'PAID' | 'PENDING' | 'CANCELLED'
  referenceId?: string
}

export interface ExpenseCategory {
  id: string
  name: string
  color: string
}

export interface ExpenseStats {
  totalSpent: number
  totalBudget?: number
  budgetVariation: number // percentage
  topCategory: string
  categoryDistribution: { name: string; value: number; color: string }[]
  monthlyTrend: { date: string; amount: number }[]
}

export const MOCK_EXPENSES: Expense[] = [
  {
    id: 'EXP-5001',
    date: '2024-03-24T10:00:00Z',
    category: 'Rent',
    description: 'Monthly Warehouse Rent - Hub A',
    amount: 15000,
    paymentMethod: 'BANK_TRANSFER',
    status: 'PAID',
  },
  {
    id: 'EXP-5002',
    date: '2024-03-23T15:30:00Z',
    category: 'Marketing',
    description: 'Google Ads Campaign - Summer Sale',
    amount: 12000,
    paymentMethod: 'CREDIT_CARD',
    status: 'PAID',
    referenceId: 'TXN-99211',
  },
  {
    id: 'EXP-5003',
    date: '2024-03-22T09:00:00Z',
    category: 'Salaries',
    description: 'Staff Salaries - March 2nd Fortnight',
    amount: 10000,
    paymentMethod: 'BANK_TRANSFER',
    status: 'PAID',
  },
  {
    id: 'EXP-5004',
    date: '2024-03-20T11:45:00Z',
    category: 'Utilities',
    description: 'Electricity & Water Bill - Office',
    amount: 3250.75,
    paymentMethod: 'UPI',
    status: 'PAID',
  },
  {
    id: 'EXP-5005',
    date: '2024-03-18T14:20:00Z',
    category: 'Others',
    description: 'Office Supplies - Stationary & Pantry',
    amount: 1850.5,
    paymentMethod: 'CASH',
    status: 'PAID',
  },
]

export const MOCK_EXPENSE_STATS: ExpenseStats = {
  totalSpent: 42100.25,
  totalBudget: 50000,
  budgetVariation: -15.8,
  topCategory: 'Rent',
  categoryDistribution: [
    { name: 'Rent', value: 15000, color: '#4F46E5' },
    { name: 'Marketing', value: 12000, color: '#10B981' },
    { name: 'Salaries', value: 10000, color: '#F59E0B' },
    { name: 'Utilities', value: 3000, color: '#EC4899' },
    { name: 'Others', value: 2100, color: '#6B7280' },
  ],
  monthlyTrend: [
    { date: '2024-01-01', amount: 38000 },
    { date: '2024-02-01', amount: 45000 },
    { date: '2024-03-01', amount: 42100 },
  ],
}

export const expensesApi = {
  getExpenses: async (): Promise<Expense[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_EXPENSES), 500))
  },
  getStats: async (): Promise<ExpenseStats> => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_EXPENSE_STATS), 500))
  },
  createExpense: async (data: Partial<Expense>): Promise<Expense> => {
    return new Promise((resolve) => {
      const newExpense: Expense = {
        id: `EXP-${Math.floor(Math.random() * 9000) + 1000}`,
        date: new Date().toISOString(),
        category: data.category || 'Others',
        description: data.description || '',
        amount: data.amount || 0,
        paymentMethod: data.paymentMethod || 'CASH',
        status: 'PAID',
        ...data,
      } as Expense
      setTimeout(() => resolve(newExpense), 800)
    })
  },
}
