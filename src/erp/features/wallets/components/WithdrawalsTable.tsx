import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { format } from 'date-fns'
import { type WithdrawalRequest } from '../api/wallets.api'
import { ArrowDownToLine, Loader2, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'

interface WithdrawalsTableProps {
  requests: WithdrawalRequest[]
  onApprove: (id: string) => Promise<void>
}

export default function WithdrawalsTable({ requests, onApprove }: WithdrawalsTableProps) {
  const [processingId, setProcessingId] = useState<string | null>(null)

  const handleApprove = async (id: string) => {
    setProcessingId(id)
    await onApprove(id)
    setProcessingId(null)
  }

  // Pending first, then recent
  const sortedRequests = [...requests].sort((a, b) => {
    if (a.status === 'PENDING' && b.status !== 'PENDING') return -1
    if (a.status !== 'PENDING' && b.status === 'PENDING') return 1
    return new Date(b.requestDate).getTime() - new Date(a.requestDate).getTime()
  })

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-slate-50 bg-slate-50/50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <ArrowDownToLine size={18} className="text-amber-500" />
          <h3 className="font-black text-slate-900 tracking-tight">Withdrawal Requests</h3>
        </div>
      </div>
      <Table>
        <TableHeader className="bg-slate-50/20">
          <TableRow className="border-slate-100 hover:bg-transparent">
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 px-6">
              Request Details
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6">
              Bank Details
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 text-right">
              Amount
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 text-center">
              Status
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 text-right px-6">
              Action
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedRequests.map((req) => (
            <TableRow
              key={req.id}
              className="group border-slate-100 hover:bg-slate-50/50 transition-colors"
            >
              <TableCell className="py-5 px-6">
                <div>
                  <p className="font-bold text-slate-900 text-sm">{req.vendorName}</p>
                  <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-widest">
                    {format(new Date(req.requestDate), 'MMM dd, yyyy HH:mm')} &middot; {req.id}
                  </p>
                </div>
              </TableCell>

              <TableCell className="py-5">
                <div>
                  <p className="text-xs font-bold text-slate-700">{req.bankDetails.accountName}</p>
                  <p className="text-[10px] font-bold text-slate-400 mt-0.5 tracking-wider uppercase">
                    A/C: {req.bankDetails.accountNumber} &middot; IFSC: {req.bankDetails.ifsc}
                  </p>
                </div>
              </TableCell>

              <TableCell className="py-5 text-right">
                <span className="text-sm font-black text-slate-900">
                  ₹{req.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </TableCell>

              <TableCell className="py-5 text-center">
                <Badge
                  className={`border-none rounded-sm px-2 py-1 text-[9px] font-black uppercase tracking-widest ${
                    req.status === 'PENDING'
                      ? 'bg-amber-50 text-amber-600'
                      : req.status === 'APPROVED'
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'bg-rose-50 text-rose-600'
                  }`}
                >
                  {req.status}
                </Badge>
              </TableCell>

              <TableCell className="py-5 text-right px-6">
                {req.status === 'PENDING' ? (
                  <Button
                    size="sm"
                    onClick={() => handleApprove(req.id)}
                    disabled={processingId === req.id}
                    className="h-8 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold transition-all shadow-sm"
                  >
                    {processingId === req.id ? (
                      <Loader2 className="animate-spin" size={14} />
                    ) : (
                      'Approve & Pay'
                    )}
                  </Button>
                ) : req.status === 'APPROVED' ? (
                  <div className="flex items-center justify-end gap-1.5 text-emerald-500 font-bold text-xs">
                    <CheckCircle2 size={16} strokeWidth={2.5} /> Settled
                  </div>
                ) : (
                  <span className="text-xs font-bold text-slate-400">Rejected</span>
                )}
              </TableCell>
            </TableRow>
          ))}
          {sortedRequests.length === 0 && (
            <TableRow>
              <TableCell colSpan={5} className="py-12 text-center text-slate-400 font-medium">
                No withdrawal requests found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
