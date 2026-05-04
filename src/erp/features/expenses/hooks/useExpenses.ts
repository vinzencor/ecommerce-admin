import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { expensesApi, type Expense } from '../api/expenses.api'

export function useExpenses() {
  return useQuery({
    queryKey: ['expenses', 'list'],
    queryFn: expensesApi.getExpenses,
  })
}

export function useExpenseStats() {
  return useQuery({
    queryKey: ['expenses', 'stats'],
    queryFn: expensesApi.getStats,
  })
}

export function useCreateExpense() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Partial<Expense>) => expensesApi.createExpense(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] })
    },
  })
}
