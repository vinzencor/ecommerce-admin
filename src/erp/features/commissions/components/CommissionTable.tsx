import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { format } from 'date-fns'
import { type CommissionRecord } from '../api/commissions.api'
import { CheckCircle2, User, Loader2 } from 'lucide-react'

interface CommissionTableProps {
  records: CommissionRecord[]
  onMarkPaid: (id: string) => Promise<void>
  isProcessingId: string | null
}

export default function CommissionTable({
  records,
  onMarkPaid,
  isProcessingId,
}: CommissionTableProps) {
  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
      <Table>
        <TableHeader className="bg-slate-50/50">
          <TableRow className="border-slate-100 hover:bg-transparent">
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 px-6">
              Transaction Details
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6">
              Vendor
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 text-right">
              Sale Amount
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 text-right">
              ERP Cut
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 text-right">
              Vendor Payout
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 text-center">
              Status
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 text-right">
              Action
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {records.map((record) => (
            <TableRow
              key={record.id}
              className="group border-slate-100 hover:bg-slate-50/50 transition-colors"
            >
              <TableCell className="py-5 px-6">
                <div>
                  <p className="font-bold text-slate-900 text-sm">{record.orderId}</p>
                  <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-widest">
                    {format(new Date(record.date), 'MMM dd, yyyy')} &middot; {record.category}
                  </p>
                </div>
              </TableCell>

              <TableCell className="py-5">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                    <User size={12} />
                  </div>
                  <span className="text-xs font-bold text-slate-700">{record.vendorName}</span>
                </div>
              </TableCell>

              <TableCell className="py-5 text-right">
                <span className="text-sm font-bold text-slate-600">
                  ₹{record.saleAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </TableCell>

              <TableCell className="py-5 text-right">
                <div className="flex flex-col items-end">
                  <span className="text-sm font-black text-emerald-600">
                    +₹{record.erpCut.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded mt-1">
                    {record.commissionRate}% RATE
                  </span>
                </div>
              </TableCell>

              <TableCell className="py-5 text-right">
                <span className="text-sm font-black text-slate-900">
                  ₹{record.vendorPayout.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </TableCell>

              <TableCell className="py-5 text-center">
                <Badge
                  className={cn(
                    'border-none rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest',
                    record.status === 'PAID'
                      ? 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      : 'bg-rose-50 text-rose-600 hover:bg-rose-100'
                  )}
                >
                  {record.status}
                </Badge>
              </TableCell>

              <TableCell className="py-5 text-right px-6">
                {record.status === 'PENDING' ? (
                  <Button
                    size="sm"
                    onClick={() => onMarkPaid(record.id)}
                    disabled={isProcessingId === record.id}
                    className="h-8 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold transition-all shadow-sm"
                  >
                    {isProcessingId === record.id ? (
                      <Loader2 className="animate-spin" size={14} />
                    ) : (
                      'Mark Paid'
                    )}
                  </Button>
                ) : (
                  <div className="flex justify-end pr-2 text-emerald-500">
                    <CheckCircle2 size={20} strokeWidth={2.5} />
                  </div>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
