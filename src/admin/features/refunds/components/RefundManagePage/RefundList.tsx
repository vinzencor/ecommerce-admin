import { MoreHorizontal, Eye, CheckCircle, XCircle, Clock } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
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
import TableSkeleton from '@/admin/components/shared/TableSkeleton'
import type { Refund, RefundStatus } from '../../api/refund.api'
import { format } from 'date-fns'

interface RefundListProps {
  refunds: Refund[]
  isLoading: boolean
  onStatusUpdate: (id: string, status: RefundStatus) => void
  page: number
  limit: number
  totalCount: number
}

export default function RefundList({
  refunds,
  isLoading,
  onStatusUpdate,
  page,
  limit,
  totalCount,
}: RefundListProps) {
  const navigate = useNavigate()

  if (isLoading) {
    return (
      <TableSkeleton
        columns={[
          { label: 'Refund ID', type: 'text' },
          { label: 'Order ID', type: 'text' },
          { label: 'User', type: 'text' },
          { label: 'Amount', type: 'text' },
          { label: 'Reason', type: 'text' },
          { label: 'Status', type: 'badge' },
          { label: 'Date', type: 'text' },
          { label: 'Action', type: 'action', headClassName: 'text-right px-6' },
        ]}
        rows={5}
      />
    )
  }

  const getStatusStyle = (status: RefundStatus) => {
    switch (status) {
      case 'REFUNDED':
        return 'bg-green-50 text-green-600 border-green-100'
      case 'REJECTED':
        return 'bg-red-50 text-red-600 border-red-100'
      case 'APPROVED':
        return 'bg-blue-50 text-blue-600 border-blue-100'
      case 'PENDING':
      default:
        return 'bg-amber-50 text-amber-600 border-amber-100'
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="border-gray-100 hover:bg-transparent">
            <TableHead className="w-16 font-bold text-gray-600 pl-6 h-12">SL</TableHead>
            <TableHead className="font-bold text-gray-600 h-12">Refund ID</TableHead>
            <TableHead className="font-bold text-gray-600 h-12">Order ID</TableHead>
            <TableHead className="font-bold text-gray-600 h-12">User</TableHead>
            <TableHead className="font-bold text-gray-600 h-12">Amount</TableHead>
            <TableHead className="font-bold text-gray-600 h-12">Reason</TableHead>
            <TableHead className="font-bold text-gray-600 h-12">Status</TableHead>
            <TableHead className="font-bold text-gray-600 h-12">Date</TableHead>
            <TableHead className="text-right font-bold text-gray-600 h-12 px-6">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {refunds.length === 0 ? (
            <TableRow>
              <TableCell colSpan={9} className="h-48 text-center text-gray-500 font-medium">
                No refunds found.
              </TableCell>
            </TableRow>
          ) : (
            refunds.map((refund, index) => (
              <TableRow
                key={refund.id}
                className="border-gray-50 hover:bg-gray-50/50 transition-colors group"
              >
                <TableCell className="py-4 pl-6 font-medium text-gray-500">
                  {String(totalCount - ((page - 1) * limit + index)).padStart(2, '0')}
                </TableCell>
                <TableCell className="py-4 font-bold text-gray-900">{refund.id}</TableCell>
                <TableCell className="py-4 font-medium text-gray-600">{refund.orderId}</TableCell>
                <TableCell className="py-4 font-bold text-gray-900">
                  <div className="flex flex-col">
                    <span>{refund.userName}</span>
                    <span className="text-xs font-medium text-gray-500">{refund.userEmail}</span>
                  </div>
                </TableCell>
                <TableCell className="py-4 font-medium text-gray-700">
                  ₹{refund.amount.toLocaleString()}
                </TableCell>
                <TableCell className="py-4 max-w-[200px]">
                  <p className="truncate text-sm text-gray-500 font-medium" title={refund.reason}>
                    {refund.reason}
                  </p>
                </TableCell>
                <TableCell className="py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusStyle(
                      refund.status
                    )}`}
                  >
                    {refund.status}
                  </span>
                </TableCell>
                <TableCell className="py-4 text-sm text-gray-500 font-medium">
                  {format(new Date(refund.createdAt), 'dd MMM, yyyy')}
                </TableCell>
                <TableCell className="py-4 text-right px-6">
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
                        Refund Options
                      </DropdownMenuLabel>
                      <DropdownMenuItem
                        onClick={() => navigate(`/admin/refunds/${refund.id}`)}
                        className="rounded-xl px-3 py-2.5 font-bold text-gray-700 focus:bg-gray-50 focus:text-gray-900 cursor-pointer"
                      >
                        <Eye className="mr-2 h-4 w-4 text-blue-500" />
                        View Details
                      </DropdownMenuItem>

                      {refund.status === 'PENDING' && (
                        <>
                          <DropdownMenuItem
                            onClick={() => onStatusUpdate(refund.id, 'APPROVED')}
                            className="rounded-xl px-3 py-2.5 font-bold text-gray-700 focus:bg-blue-50 focus:text-blue-600 cursor-pointer"
                          >
                            <Clock className="mr-2 h-4 w-4 text-blue-500" />
                            Approve Refund
                          </DropdownMenuItem>
                        </>
                      )}

                      {(refund.status === 'PENDING' || refund.status === 'APPROVED') && (
                        <>
                          <DropdownMenuItem
                            onClick={() => onStatusUpdate(refund.id, 'REFUNDED')}
                            className="rounded-xl px-3 py-2.5 font-bold text-gray-700 focus:bg-green-50 focus:text-green-600 cursor-pointer"
                          >
                            <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                            Mark Refunded
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => onStatusUpdate(refund.id, 'REJECTED')}
                            className="rounded-xl px-3 py-2.5 font-bold text-red-600 focus:bg-red-50 focus:text-red-700 cursor-pointer"
                          >
                            <XCircle className="mr-2 h-4 w-4 text-red-500" />
                            Reject Refund
                          </DropdownMenuItem>
                        </>
                      )}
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
