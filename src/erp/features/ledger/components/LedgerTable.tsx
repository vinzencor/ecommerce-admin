import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { type LedgerEntry } from '../api/ledger.api'
import { format } from 'date-fns'
import { Search, Filter, ArrowDownToLine, ArrowUpFromLine } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { useState } from 'react'

interface LedgerTableProps {
  entries: LedgerEntry[]
}

export default function LedgerTable({ entries }: LedgerTableProps) {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredEntries = entries.filter(
    (entry) =>
      entry.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.referenceId.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-black text-gray-900 tracking-tight">Financial Ledger</h3>
          <p className="text-sm text-gray-500">History of all auditable transactions</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative group">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-900 transition-colors"
              size={18}
            />
            <Input
              placeholder="Search by ID or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="h-11 w-full md:w-72 bg-white border-gray-100 rounded-2xl pl-10 focus:ring-2 focus:ring-gray-200 transition-all shadow-sm"
            />
          </div>
          <button className="h-11 px-4 bg-white border border-gray-100 rounded-2xl text-gray-600 hover:text-gray-900 hover:border-gray-900 transition-all flex items-center gap-2 font-bold shadow-sm">
            <Filter size={18} />
            Filters
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow className="border-gray-100 hover:bg-transparent">
              <TableHead className="font-black text-gray-400 uppercase tracking-widest text-[10px] py-6 px-6">
                Transaction
              </TableHead>
              <TableHead className="font-black text-gray-400 uppercase tracking-widest text-[10px] py-6">
                Type
              </TableHead>
              <TableHead className="font-black text-gray-400 uppercase tracking-widest text-[10px] py-6 text-right">
                Amount
              </TableHead>
              <TableHead className="font-black text-gray-400 uppercase tracking-widest text-[10px] py-6">
                Reference
              </TableHead>
              <TableHead className="font-black text-gray-400 uppercase tracking-widest text-[10px] py-6">
                Status
              </TableHead>
              <TableHead className="font-black text-gray-400 uppercase tracking-widest text-[10px] py-6 text-right">
                Date
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredEntries.map((entry) => (
              <TableRow
                key={entry.id}
                className="group border-gray-100 hover:bg-gray-50/50 transition-colors"
              >
                <TableCell className="py-6 px-6">
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        'w-10 h-10 rounded-xl flex items-center justify-center shadow-sm transition-transform group-hover:scale-110',
                        entry.amount > 0
                          ? 'bg-emerald-50 text-emerald-600'
                          : 'bg-rose-50 text-rose-600'
                      )}
                    >
                      {entry.amount > 0 ? (
                        <ArrowDownToLine size={20} />
                      ) : (
                        <ArrowUpFromLine size={20} />
                      )}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm leading-tight">{entry.id}</p>
                      <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                        {entry.description}
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-6">
                  <Badge
                    className={cn(
                      'rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest border',
                      entry.type === 'REVENUE' && 'bg-blue-50 text-blue-600 border-blue-100',
                      entry.type === 'EXPENSE' && 'bg-rose-50 text-rose-600 border-rose-100',
                      entry.type === 'COGS' && 'bg-amber-50 text-amber-600 border-amber-100',
                      entry.type === 'COMMISSION' &&
                        'bg-purple-50 text-purple-600 border-purple-100',
                      entry.type === 'REFUND' && 'bg-gray-50 text-gray-600 border-gray-200'
                    )}
                  >
                    {entry.type}
                  </Badge>
                </TableCell>
                <TableCell className="py-6 text-right">
                  <span
                    className={cn(
                      'text-sm font-black',
                      entry.amount > 0 ? 'text-emerald-600' : 'text-rose-600'
                    )}
                  >
                    {entry.amount > 0 ? '+' : ''}₹
                    {Math.abs(entry.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                </TableCell>
                <TableCell className="py-6 font-bold text-xs text-blue-500 hover:underline cursor-pointer">
                  {entry.referenceId}
                </TableCell>
                <TableCell className="py-6">
                  <div className="flex items-center gap-2">
                    <div
                      className={cn(
                        'w-2 h-2 rounded-full animate-pulse',
                        entry.status === 'COMPLETED'
                          ? 'bg-emerald-500'
                          : entry.status === 'PENDING'
                            ? 'bg-amber-500'
                            : 'bg-rose-500'
                      )}
                    />
                    <span className="text-xs font-bold text-gray-700">{entry.status}</span>
                  </div>
                </TableCell>
                <TableCell className="py-6 text-right">
                  <p className="text-xs font-bold text-gray-500">
                    {format(new Date(entry.date), 'MMM dd, yyyy')}
                  </p>
                  <p className="text-[10px] text-gray-300 font-medium">
                    {format(new Date(entry.date), 'hh:mm a')}
                  </p>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
