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
import { type Expense } from '../api/expenses.api'
import { format } from 'date-fns'
import { Receipt, CreditCard, Banknote, Smartphone } from 'lucide-react'

interface ExpenseTableProps {
  expenses: Expense[]
}

const methodIcons = {
  CASH: Banknote,
  BANK_TRANSFER: Building2,
  CREDIT_CARD: CreditCard,
  UPI: Smartphone,
}

import { Building2 } from 'lucide-react'

export default function ExpenseTable({ expenses }: ExpenseTableProps) {
  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
      <Table>
        <TableHeader className="bg-slate-50/50">
          <TableRow className="border-slate-100 hover:bg-transparent">
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 px-6">
              Expense Details
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6">
              Category
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6">
              Payment
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 text-right">
              Amount
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6">
              Status
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 text-right">
              Date
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {expenses.map((expense) => {
            const Icon = methodIcons[expense.paymentMethod] || Receipt
            return (
              <TableRow
                key={expense.id}
                className="group border-slate-100 hover:bg-slate-50/50 transition-colors"
              >
                <TableCell className="py-6 px-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 shadow-sm group-hover:bg-slate-900 group-hover:text-white transition-all">
                      <Receipt size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-sm leading-tight">{expense.id}</p>
                      <p className="text-xs text-slate-500 mt-0.5 max-w-[200px] truncate">
                        {expense.description}
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-6">
                  <Badge className="bg-slate-100 text-slate-600 hover:bg-slate-200 border-none rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest">
                    {expense.category}
                  </Badge>
                </TableCell>
                <TableCell className="py-6">
                  <div className="flex items-center gap-2 text-slate-500">
                    <Icon size={16} />
                    <span className="text-xs font-bold">
                      {expense.paymentMethod.replace('_', ' ')}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="py-6 text-right">
                  <span className="text-sm font-black text-slate-900">
                    ₹{expense.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                </TableCell>
                <TableCell className="py-6">
                  <div className="flex items-center gap-2">
                    <div
                      className={cn(
                        'w-2 h-2 rounded-full',
                        expense.status === 'PAID' ? 'bg-emerald-500' : 'bg-amber-500'
                      )}
                    />
                    <span className="text-xs font-bold text-slate-700">{expense.status}</span>
                  </div>
                </TableCell>
                <TableCell className="py-6 text-right px-6">
                  <p className="text-xs font-bold text-slate-500">
                    {format(new Date(expense.date), 'MMM dd, yyyy')}
                  </p>
                  <p className="text-[10px] text-slate-300 font-medium tracking-tight">
                    {format(new Date(expense.date), 'hh:mm a')}
                  </p>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
