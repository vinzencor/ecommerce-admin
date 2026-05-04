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
import { type RefundRequest } from '../api/refunds.api'
import { Undo2, Loader2, CheckCircle2, XCircle, User } from 'lucide-react'
import { useState } from 'react'

interface RefundsTableProps {
  requests: RefundRequest[]
  onProcess: (id: string, action: 'APPROVE' | 'REJECT') => Promise<void>
}

export default function RefundsTable({ requests, onProcess }: RefundsTableProps) {
  const [processingId, setProcessingId] = useState<string | null>(null)

  const handleAction = async (id: string, action: 'APPROVE' | 'REJECT') => {
    setProcessingId(id)
    await onProcess(id, action)
    setProcessingId(null)
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-slate-50 bg-slate-50/50 flex items-center gap-3">
        <Undo2 size={18} className="text-amber-500" />
        <h3 className="font-black text-slate-900 tracking-tight">Return Requests</h3>
      </div>
      <Table>
        <TableHeader className="bg-slate-50/20">
          <TableRow className="border-slate-100 hover:bg-transparent">
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 px-6">
              Return Details
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6">
              Customer
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 text-right">
              Amount
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 text-center">
              Status
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 text-right px-6">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {requests.map((req) => (
            <TableRow
              key={req.id}
              className="group border-slate-100 hover:bg-slate-50/50 transition-colors"
            >
              <TableCell className="py-5 px-6">
                <div>
                  <p className="font-bold text-slate-900 text-sm">{req.vendorName}</p>
                  <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-widest">
                    Order: {req.orderId} &middot; {req.id}
                  </p>
                  <p className="text-xs text-slate-500 mt-2 line-clamp-1 italic">"{req.reason}"</p>
                </div>
              </TableCell>

              <TableCell className="py-5">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 shrink-0">
                    <User size={14} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-700">{req.customerDetails.name}</p>
                    <p className="text-[10px] font-bold text-slate-400 mt-0.5 uppercase tracking-wider">
                      {req.customerDetails.phone}
                    </p>
                  </div>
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
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleAction(req.id, 'REJECT')}
                      disabled={processingId === req.id}
                      className="h-8 rounded-xl text-rose-600 hover:text-rose-700 hover:bg-rose-50 text-xs font-bold transition-all"
                    >
                      Reject
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => handleAction(req.id, 'APPROVE')}
                      disabled={processingId === req.id}
                      className="h-8 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold transition-all shadow-sm"
                    >
                      {processingId === req.id ? (
                        <Loader2 className="animate-spin" size={14} />
                      ) : (
                        'Approve Refund'
                      )}
                    </Button>
                  </div>
                ) : req.status === 'APPROVED' ? (
                  <div className="flex items-center justify-end gap-1.5 text-emerald-500 font-bold text-xs">
                    <CheckCircle2 size={16} strokeWidth={2.5} /> Refunded
                  </div>
                ) : (
                  <div className="flex items-center justify-end gap-1.5 text-rose-500 font-bold text-xs">
                    <XCircle size={16} strokeWidth={2.5} /> Rejected
                  </div>
                )}
              </TableCell>
            </TableRow>
          ))}
          {requests.length === 0 && (
            <TableRow>
              <TableCell colSpan={5} className="py-12 text-center text-slate-400 font-medium">
                No return requests found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
