import { MoreHorizontal, Eye, Package } from 'lucide-react'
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

export interface Order {
  id: string
  orderNumber: string
  customerName: string
  date: string
  totalAmount: number
  paymentMethod: 'COD' | 'ONLINE'
  status: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED'
}

interface OrderListProps {
  orders: Order[]
  page: number
}

export default function OrderList({ orders, page }: OrderListProps) {
  const navigate = useNavigate()

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200'
      case 'PROCESSING':
        return 'bg-blue-100 text-blue-700 border-blue-200'
      case 'SHIPPED':
        return 'bg-indigo-100 text-indigo-700 border-indigo-200'
      case 'DELIVERED':
        return 'bg-green-100 text-green-700 border-green-200'
      case 'CANCELLED':
        return 'bg-red-100 text-red-700 border-red-200'
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  return (
    <div className="space-y-4">
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow className="border-gray-100 hover:bg-transparent">
              <TableHead className="w-16 font-bold text-gray-700 h-14 pl-6">SL No</TableHead>
              <TableHead className="font-bold text-gray-700 h-14">Order ID</TableHead>
              <TableHead className="font-bold text-gray-700 h-14">Customer</TableHead>
              <TableHead className="font-bold text-gray-700 h-14 text-center">Date</TableHead>
              <TableHead className="font-bold text-gray-700 h-14 text-right">Amount</TableHead>
              <TableHead className="font-bold text-gray-700 h-14 text-center">Payment</TableHead>
              <TableHead className="font-bold text-gray-700 h-14 text-center">Status</TableHead>
              <TableHead className="text-right font-bold text-gray-700 h-14 px-6">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="h-48 text-center">
                  <div className="flex flex-col items-center justify-center space-y-3 text-gray-400">
                    <Package className="w-12 h-12 opacity-20" />
                    <p className="font-medium">No orders found.</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              orders.map((order, index) => (
                <TableRow
                  key={order.id}
                  className="border-gray-50 hover:bg-blue-50/30 transition-colors group"
                >
                  <TableCell className="py-4 pl-6 font-medium text-gray-500">
                    {(page - 1) * 10 + index + 1}
                  </TableCell>
                  <TableCell className="py-4 font-bold text-gray-900">
                    {order.orderNumber}
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {order.customerName}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="py-4 text-center">
                    <span className="text-gray-500 font-medium">{order.date}</span>
                  </TableCell>
                  <TableCell className="py-4 text-right font-bold text-gray-900">
                    ₹{order.totalAmount.toLocaleString()}
                  </TableCell>
                  <TableCell className="py-4 text-center">
                    <Badge variant="outline" className="rounded-lg font-bold">
                      {order.paymentMethod}
                    </Badge>
                  </TableCell>
                  <TableCell className="py-4 text-center">
                    <Badge
                      className={`rounded-lg font-bold border ${getStatusColor(order.status)} shadow-none`}
                    >
                      {order.status}
                    </Badge>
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
                        className="rounded-2xl border-0 shadow-xl bg-white/95 backdrop-blur-xl p-2 min-w-40"
                      >
                        <DropdownMenuLabel className="text-gray-400 text-xs font-bold uppercase tracking-widest px-3 py-2">
                          Options
                        </DropdownMenuLabel>
                        <DropdownMenuItem
                          onClick={() => navigate(`/vendor/orders/${order.id}`)}
                          className="rounded-xl px-3 py-2.5 font-bold text-gray-700 focus:bg-blue-50 focus:text-blue-600 cursor-pointer"
                        >
                          <Eye className="mr-2 h-4 w-4" />
                          View details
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
    </div>
  )
}
