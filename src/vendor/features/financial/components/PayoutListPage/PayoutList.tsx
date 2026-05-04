import { MoreHorizontal, Eye, ExternalLink } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useNavigate } from 'react-router-dom'
import { format } from 'date-fns'
import type { Payout } from '../../api/financial.api'

interface PayoutListProps {
  payouts: Payout[]
  page: number
  limit: number
  totalCount: number
}

export default function PayoutList({ payouts, page, limit, totalCount }: PayoutListProps) {
  const navigate = useNavigate()

  const getStatusStyle = (status: Payout['status']) => {
    switch (status) {
      case 'PAID':
        return 'bg-green-50 text-green-600 border-green-100'
      case 'FAILED':
        return 'bg-red-50 text-red-600 border-red-100'
      case 'PROCESSING':
        return 'bg-blue-50 text-blue-600 border-blue-100'
      case 'PENDING':
      default:
        return 'bg-amber-50 text-amber-600 border-amber-100'
    }
  }

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden">
      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="border-gray-100 hover:bg-transparent">
            <TableHead className="w-16 font-bold text-gray-700 h-14 pl-6 text-[10px] uppercase tracking-widest">
              SL
            </TableHead>
            <TableHead className="font-bold text-gray-700 h-14 text-[10px] uppercase tracking-widest">
              Transaction ID
            </TableHead>
            <TableHead className="font-bold text-gray-700 h-14 text-[10px] uppercase tracking-widest text-center">
              Order ID
            </TableHead>
            <TableHead className="font-bold text-gray-700 h-14 text-[10px] uppercase tracking-widest text-right">
              Amount
            </TableHead>
            <TableHead className="font-bold text-gray-700 h-14 text-[10px] uppercase tracking-widest text-right text-rose-500">
              Tax/Comm
            </TableHead>
            <TableHead className="font-bold text-gray-700 h-14 text-[10px] uppercase tracking-widest text-right text-green-600">
              Net Payout
            </TableHead>
            <TableHead className="font-bold text-gray-700 h-14 text-[10px] uppercase tracking-widest text-center">
              Date
            </TableHead>
            <TableHead className="font-bold text-gray-700 h-14 text-[10px] uppercase tracking-widest text-center">
              Status
            </TableHead>
            <TableHead className="text-right font-bold text-gray-700 h-14 px-6 text-[10px] uppercase tracking-widest">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {payouts.length === 0 ? (
            <TableRow>
              <TableCell colSpan={9} className="h-48 text-center">
                <div className="flex flex-col items-center justify-center space-y-3 opacity-50">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center">
                    <ExternalLink className="w-8 h-8 text-gray-400 rotate-45" />
                  </div>
                  <p className="text-xl font-bold text-gray-900">No payouts found</p>
                </div>
              </TableCell>
            </TableRow>
          ) : (
            payouts.map((payout, index) => (
              <TableRow
                key={payout.id}
                className="border-gray-50 hover:bg-blue-50/10 transition-colors group cursor-pointer"
                onClick={() => navigate(`/vendor/financial/${payout.id}`)}
              >
                <TableCell className="py-5 pl-6 font-medium text-gray-400">
                  {String(totalCount - ((page - 1) * limit + index)).padStart(2, '0')}
                </TableCell>
                <TableCell className="py-5">
                  <span className="font-black text-gray-900 tracking-tight">{payout.txnId}</span>
                </TableCell>
                <TableCell className="py-5 text-center">
                  <Badge
                    variant="secondary"
                    className="bg-gray-100 text-gray-600 border-none font-bold text-[10px] uppercase tracking-tight"
                  >
                    {payout.orderId}
                  </Badge>
                </TableCell>
                <TableCell className="py-5 text-right font-bold text-gray-700">
                  ₹{payout.orderAmount.toLocaleString()}
                </TableCell>
                <TableCell className="py-5 text-right font-bold text-rose-500/80">
                  - ₹{payout.commission.toLocaleString()}
                </TableCell>
                <TableCell className="py-5 text-right">
                  <span className="font-black text-gray-900">
                    ₹{payout.netAmount.toLocaleString()}
                  </span>
                </TableCell>
                <TableCell className="py-5 text-center font-medium text-gray-500 text-xs">
                  {format(new Date(payout.date), 'dd MMM, yyyy')}
                </TableCell>
                <TableCell className="py-5 text-center" onClick={(e) => e.stopPropagation()}>
                  <Badge
                    className={`rounded-lg font-bold border ${getStatusStyle(payout.status)} shadow-none px-3 py-1 text-[10px] uppercase tracking-widest`}
                  >
                    {payout.status}
                  </Badge>
                </TableCell>
                <TableCell className="py-5 text-right px-6" onClick={(e) => e.stopPropagation()}>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className="h-10 w-10 p-0 rounded-xl hover:bg-white hover:shadow-md transition-all"
                      >
                        <MoreHorizontal className="h-5 w-5 text-gray-500" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="end"
                      className="rounded-2xl border-0 shadow-xl bg-white/95 backdrop-blur-xl p-2 min-w-48"
                    >
                      <DropdownMenuLabel className="text-gray-400 text-[10px] font-black uppercase tracking-widest px-3 py-2">
                        Transaction Action
                      </DropdownMenuLabel>
                      <DropdownMenuItem
                        onClick={() => navigate(`/vendor/financial/${payout.id}`)}
                        className="rounded-xl px-3 py-2.5 font-bold text-gray-700 focus:bg-gray-50 focus:text-gray-900 cursor-pointer"
                      >
                        <Eye className="mr-2 h-4 w-4 text-blue-500" />
                        View Statement
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
