import { Link } from 'react-router-dom'
import {
  MoreHorizontal,
  Store as StoreIcon,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  Activity,
} from 'lucide-react'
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

export interface PayoutRequest {
  id: string
  txnId: string
  vendorName: string
  orderId: string
  orderAmount: string
  commission: string
  netAmount: string
  date: string
  status: 'PENDING' | 'PROCESSING' | 'PAID' | 'FAILED'
}

interface PayoutListProps {
  payouts: PayoutRequest[]
  isLoading?: boolean
  page: number
  limit: number
  totalCount: number
}

export default function PayoutList({
  payouts,
  isLoading,
  page,
  limit,
  totalCount,
}: PayoutListProps) {
  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
        <div className="animate-spin w-8 h-8 border-4 border-gray-900 border-t-transparent rounded-full mx-auto mb-4" />
        <p className="text-gray-500 font-medium">Loading payouts...</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="hover:bg-transparent border-gray-100">
            <TableHead className="w-16 font-bold text-gray-600 pl-6">SL</TableHead>
            <TableHead className="font-bold text-gray-600">Txn ID</TableHead>
            <TableHead className="font-bold text-gray-600">Vendor</TableHead>
            <TableHead className="font-bold text-gray-600">Order ID</TableHead>
            <TableHead className="font-bold text-gray-600">Order Amt</TableHead>
            <TableHead className="font-bold text-gray-600">Commission</TableHead>
            <TableHead className="font-bold text-gray-900">Net Payout</TableHead>
            <TableHead className="font-bold text-gray-600">Date</TableHead>
            <TableHead className="font-bold text-gray-600">Status</TableHead>
            <TableHead className="w-16 text-right font-bold text-gray-600 pr-6">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {payouts.length === 0 ? (
            <TableRow>
              <TableCell colSpan={9} className="h-64 text-center">
                <div className="flex flex-col items-center justify-center text-gray-400">
                  <StoreIcon size={48} className="mb-4 opacity-20" />
                  <p className="text-lg font-medium">No payouts found</p>
                  <p className="text-sm">Try adjusting your filters</p>
                </div>
              </TableCell>
            </TableRow>
          ) : (
            payouts.map((item, index) => (
              <TableRow
                key={item.id}
                className="group hover:bg-gray-50/50 transition-colors border-gray-50"
              >
                <TableCell className="font-medium text-gray-400 pl-6 uppercase text-xs">
                  {String(totalCount - ((page - 1) * limit + index)).padStart(2, '0')}
                </TableCell>
                <TableCell>
                  <span className="font-bold text-gray-900">{item.txnId}</span>
                </TableCell>
                <TableCell>
                  <span className="font-semibold text-gray-900 flex items-center gap-2">
                    <StoreIcon size={14} className="text-gray-400" />
                    {item.vendorName}
                  </span>
                </TableCell>
                <TableCell>
                  <span className="text-sm font-medium text-gray-500">{item.orderId}</span>
                </TableCell>
                <TableCell className="text-sm font-medium text-gray-500">
                  {item.orderAmount}
                </TableCell>
                <TableCell className="text-sm font-medium text-red-500">
                  - {item.commission}
                </TableCell>
                <TableCell>
                  <span className="font-bold text-green-600">{item.netAmount}</span>
                </TableCell>
                <TableCell className="text-sm font-medium text-gray-500">{item.date}</TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    className={`
                      px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider
                      ${
                        item.status === 'PAID'
                          ? 'bg-green-50 text-green-600 border-green-100'
                          : item.status === 'FAILED'
                            ? 'bg-red-50 text-red-600 border-red-100'
                            : item.status === 'PROCESSING'
                              ? 'bg-blue-50 text-blue-600 border-blue-100'
                              : 'bg-yellow-50 text-yellow-600 border-yellow-100'
                      }
                    `}
                  >
                    <div className="flex items-center gap-1.5">
                      {item.status === 'PAID' ? (
                        <CheckCircle2 size={12} />
                      ) : item.status === 'FAILED' ? (
                        <XCircle size={12} />
                      ) : item.status === 'PROCESSING' ? (
                        <Activity size={12} />
                      ) : (
                        <Clock size={12} />
                      )}
                      {item.status}
                    </div>
                  </Badge>
                </TableCell>
                <TableCell className="text-right pr-6">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className="h-8 w-8 p-0 rounded-full hover:bg-white hover:shadow-sm"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48 rounded-xl p-2">
                      <DropdownMenuLabel className="text-xs text-gray-400 font-bold uppercase py-2">
                        Actions
                      </DropdownMenuLabel>
                      <DropdownMenuItem className="rounded-lg font-medium cursor-pointer" asChild>
                        <Link to={`/admin/payouts/${item.id}`} className="flex items-center">
                          <Eye size={14} className="mr-2" />
                          View Details
                        </Link>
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
