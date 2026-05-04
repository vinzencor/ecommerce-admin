import { useLedgerEntries } from '../hooks/useLedger'
import LedgerTable from '../components/LedgerTable'
import { Card } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { ArrowDownCircle, ArrowUpCircle, Wallet, Download, Calendar, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState, useMemo } from 'react'
import { cn } from '@/lib/utils'

export default function LedgerPage() {
  const { data: entries, isLoading } = useLedgerEntries()
  const [searchTerm, setSearchTerm] = useState('')
  const [typeFilter, setTypeFilter] = useState<string>('ALL')
  const [statusFilter, setStatusFilter] = useState<string>('ALL')

  const filteredEntries = useMemo(() => {
    if (!entries) return []
    return entries.filter((entry) => {
      const matchesSearch =
        entry.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        entry.referenceId.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesType = typeFilter === 'ALL' || entry.type === typeFilter
      const matchesStatus = statusFilter === 'ALL' || entry.status === statusFilter
      return matchesSearch && matchesType && matchesStatus
    })
  }, [entries, searchTerm, typeFilter, statusFilter])

  const totals = useMemo(() => {
    if (!filteredEntries) return { credits: 0, debits: 0, net: 0 }
    const credits = filteredEntries
      .filter((e) => e.amount > 0)
      .reduce((acc, curr) => acc + curr.amount, 0)
    const debits = Math.abs(
      filteredEntries.filter((e) => e.amount < 0).reduce((acc, curr) => acc + curr.amount, 0)
    )
    return {
      credits,
      debits,
      net: credits - debits,
    }
  }, [filteredEntries])

  if (isLoading) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex justify-between items-center">
          <Skeleton className="h-10 w-48 rounded-xl" />
          <Skeleton className="h-10 w-32 rounded-xl" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-3xl" />
          ))}
        </div>
        <Skeleton className="h-[600px] rounded-3xl" />
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Transactional Ledger
          </h1>
          <p className="text-sm text-slate-500 font-medium mt-1">
            Complete auditable history of all financial movements
          </p>
        </div>
        <Button className="h-11 px-6 rounded-2xl bg-slate-900 hover:bg-black text-white shadow-lg transition-all flex items-center gap-2 font-bold">
          <Download size={18} />
          Export Audit Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 rounded-3xl border-slate-100 bg-white shadow-sm flex items-center gap-5 group hover:border-indigo-100 transition-all duration-300">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
            <ArrowDownCircle size={28} strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-[11px] font-black uppercase tracking-widest text-slate-400">
              Total Inflow
            </p>
            <h3 className="text-2xl font-black text-slate-900">
              ₹{totals.credits.toLocaleString('en-IN')}
            </h3>
          </div>
        </Card>

        <Card className="p-6 rounded-3xl border-slate-100 bg-white shadow-sm flex items-center gap-5 group hover:border-rose-100 transition-all duration-300">
          <div className="w-14 h-14 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-600 group-hover:scale-110 transition-transform">
            <ArrowUpCircle size={28} strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-[11px] font-black uppercase tracking-widest text-slate-400">
              Total Outflow
            </p>
            <h3 className="text-2xl font-black text-slate-900">
              ₹{totals.debits.toLocaleString('en-IN')}
            </h3>
          </div>
        </Card>

        <Card className="p-6 rounded-3xl border-slate-100 bg-slate-900 shadow-xl flex items-center gap-5 group relative overflow-hidden transition-all duration-300">
          <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-white z-10">
            <Wallet size={28} strokeWidth={2.5} />
          </div>
          <div className="z-10">
            <p className="text-[11px] font-black uppercase tracking-widest text-white/50">
              Net Movement
            </p>
            <h3
              className={cn(
                'text-2xl font-black',
                totals.net >= 0 ? 'text-emerald-400' : 'text-rose-400'
              )}
            >
              {totals.net >= 0 ? '+' : ''}₹{totals.net.toLocaleString('en-IN')}
            </h3>
          </div>
          {/* Subtle flare */}
          <div className="absolute -right-4 -top-4 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full" />
        </Card>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1 group">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors"
            size={18}
          />
          <Input
            placeholder="Search reference, description..."
            className="h-12 pl-11 rounded-2xl border-slate-100 bg-white shadow-sm focus:ring-2 focus:ring-indigo-100 transition-all font-medium"
            value={searchTerm}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            className="h-12 px-5 rounded-2xl border-slate-100 bg-white shadow-sm text-sm font-bold text-slate-600 focus:ring-2 focus:ring-indigo-100 outline-none cursor-pointer appearance-none min-w-[140px]"
            value={typeFilter}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setTypeFilter(e.target.value)}
          >
            <option value="ALL">All Types</option>
            <option value="REVENUE">Revenue</option>
            <option value="EXPENSE">Expense</option>
            <option value="COGS">COGS</option>
            <option value="COMMISSION">Commission</option>
            <option value="REFUND">Refund</option>
          </select>

          <select
            className="h-12 px-5 rounded-2xl border-slate-100 bg-white shadow-sm text-sm font-bold text-slate-600 focus:ring-2 focus:ring-indigo-100 outline-none cursor-pointer appearance-none min-w-[140px]"
            value={statusFilter}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setStatusFilter(e.target.value)}
          >
            <option value="ALL">All Status</option>
            <option value="COMPLETED">Completed</option>
            <option value="PENDING">Pending</option>
            <option value="CANCELLED">Cancelled</option>
          </select>

          <Button
            variant="outline"
            className="h-12 px-5 rounded-2xl border-slate-100 bg-white shadow-sm font-bold text-slate-600 hover:text-slate-900 transition-all flex items-center gap-2"
          >
            <Calendar size={18} />
            Date Range
          </Button>

          {(searchTerm || typeFilter !== 'ALL' || statusFilter !== 'ALL') && (
            <Button
              variant="ghost"
              className="h-12 px-4 text-rose-500 font-bold hover:text-rose-600 hover:bg-rose-50 rounded-2xl transition-all"
              onClick={() => {
                setSearchTerm('')
                setTypeFilter('ALL')
                setStatusFilter('ALL')
              }}
            >
              Clear
            </Button>
          )}
        </div>
      </div>

      {/* Ledger Table Section */}
      <LedgerTable entries={filteredEntries} />
    </div>
  )
}
