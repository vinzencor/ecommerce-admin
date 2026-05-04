import { useExpenses, useExpenseStats } from '../hooks/useExpenses'
import ExpenseTable from '../components/ExpenseTable'
import ExpenseSummary from '../components/ExpenseSummary'
import CategoryBreakdown from '../components/CategoryBreakdown'
import AddExpenseModal from '../components/AddExpenseModal'
import { Skeleton } from '@/components/ui/skeleton'
import { Download, Search, History } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState, useMemo } from 'react'
import { Card } from '@/components/ui/card'

export default function ExpensePage() {
  const { data: expenses, isLoading: expensesLoading } = useExpenses()
  const { data: stats, isLoading: statsLoading } = useExpenseStats()
  const [searchTerm, setSearchTerm] = useState('')

  const filteredExpenses = useMemo(() => {
    if (!expenses) return []
    return expenses.filter(
      (exp) =>
        exp.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exp.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exp.id.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [expenses, searchTerm])

  const isLoading = expensesLoading || statsLoading

  if (isLoading) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <Skeleton className="h-10 w-64 rounded-xl" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-3xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Skeleton className="h-[400px] lg:col-span-1 rounded-3xl" />
          <Skeleton className="h-[400px] lg:col-span-2 rounded-3xl" />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-2xl bg-rose-600 flex items-center justify-center shadow-lg shadow-rose-200">
              <History className="text-white" size={20} />
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Expense Tracking</h1>
          </div>
          <p className="text-sm text-slate-500 font-medium ml-13">
            Real-time operational cost management and categorical audits
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="h-11 px-5 rounded-2xl border-slate-100 bg-white shadow-sm font-bold text-slate-600 hover:text-slate-900 transition-all flex items-center gap-2"
          >
            <Download size={18} />
            Export
          </Button>
          <AddExpenseModal />
        </div>
      </div>

      {/* Summary Section */}
      {stats && <ExpenseSummary stats={stats} />}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Col: Analytics */}
        <div className="lg:col-span-5 space-y-8">
          {stats && <CategoryBreakdown distribution={stats.categoryDistribution} />}

          <Card className="p-8 rounded-3xl bg-indigo-600 border-none shadow-2xl shadow-indigo-100 overflow-hidden relative group">
            <div className="relative z-10 text-white">
              <h4 className="text-lg font-black mb-1">Financial Tip</h4>
              <p className="text-sm text-indigo-100 leading-relaxed opacity-90">
                Categorizing your expenses accurately helps the ERP generate predictive budget
                forecasts for next quarter.
              </p>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-[50px] rounded-full group-hover:scale-150 transition-transform duration-1000" />
          </Card>
        </div>

        {/* Right Col: Transaction List */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-black text-slate-900 tracking-tight">
              Recent Transactions
            </h3>
            <div className="relative group w-64">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors"
                size={16}
              />
              <Input
                placeholder="Search description..."
                className="h-10 pl-10 rounded-xl border-slate-100 bg-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <ExpenseTable expenses={filteredExpenses} />
        </div>
      </div>
    </div>
  )
}
