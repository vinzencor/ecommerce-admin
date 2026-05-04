import { Link } from 'react-router-dom'
import { MoreHorizontal, User as UserIcon, CheckCircle2, XCircle, Clock, Eye } from 'lucide-react'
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

export interface ReturnRequest {
  id: string
  orderId: string
  customerName: string
  returnDate: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'COMPLETED'
  reason: string
  type?: 'RETURN' | 'EXCHANGE'
}

interface ReturnListProps {
  returns: ReturnRequest[]
  isLoading?: boolean
  page: number
  limit: number
  totalCount: number
}

export default function ReturnList({
  returns,
  isLoading,
  page,
  limit,
  totalCount,
}: ReturnListProps) {
  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
        <div className="animate-spin w-8 h-8 border-4 border-gray-900 border-t-transparent rounded-full mx-auto mb-4" />
        <p className="text-gray-500 font-medium">Loading return requests...</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="hover:bg-transparent border-gray-100">
            <TableHead className="w-16 font-bold text-gray-600 pl-6">SL</TableHead>
            <TableHead className="font-bold text-gray-600">Order ID</TableHead>
            <TableHead className="font-bold text-gray-600">Customer</TableHead>
            <TableHead className="font-bold text-gray-600">Type</TableHead>
            <TableHead className="font-bold text-gray-600">Date</TableHead>
            <TableHead className="font-bold text-gray-600">Status</TableHead>
            <TableHead className="w-16 text-right font-bold text-gray-600 pr-6">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {returns.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="h-64 text-center">
                <div className="flex flex-col items-center justify-center text-gray-400">
                  <UserIcon size={48} className="mb-4 opacity-20" />
                  <p className="text-lg font-medium">No return or exchange requests found</p>
                  <p className="text-sm">Try adjusting your filters</p>
                </div>
              </TableCell>
            </TableRow>
          ) : (
            returns.map((item, index) => (
              <TableRow
                key={item.id}
                className="group hover:bg-gray-50/50 transition-colors border-gray-50"
              >
                <TableCell className="font-medium text-gray-400 pl-6">
                  {String(totalCount - ((page - 1) * limit + index)).padStart(2, '0')}
                </TableCell>
                <TableCell>
                  <span className="font-bold text-gray-900">{item.orderId}</span>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-semibold text-gray-900">{item.customerName}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      item.type === 'EXCHANGE'
                        ? 'bg-purple-50 text-purple-600 border border-purple-100'
                        : 'bg-orange-50 text-orange-600 border border-orange-100'
                    }`}
                  >
                    {item.type === 'EXCHANGE' ? '↔ Exchange' : '↩ Return'}
                  </span>
                </TableCell>
                <TableCell className="text-sm font-medium text-gray-500">
                  {item.returnDate}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    className={`
                      px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider
                      ${
                        item.status === 'COMPLETED'
                          ? 'bg-green-50 text-green-600 border-green-100'
                          : item.status === 'REJECTED'
                            ? 'bg-red-50 text-red-600 border-red-100'
                            : item.status === 'PENDING'
                              ? 'bg-yellow-50 text-yellow-600 border-yellow-100'
                              : 'bg-blue-50 text-blue-600 border-blue-100'
                      }
                    `}
                  >
                    <div className="flex items-center gap-1.5">
                      {item.status === 'COMPLETED' ? (
                        <CheckCircle2 size={12} />
                      ) : item.status === 'REJECTED' ? (
                        <XCircle size={12} />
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
                        <Link to={`/admin/returns/${item.id}`} className="flex items-center">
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
