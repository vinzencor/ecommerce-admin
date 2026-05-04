import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { format } from 'date-fns'
import { type Order, type OrderStatus } from '../api/orders.api'
import OrderStatusBadge from './OrderStatusBadge'
import { User, Layers, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useState } from 'react'

interface OrdersTableProps {
  orders: Order[]
  onStatusChange: (id: string, status: OrderStatus) => Promise<void>
}

export default function OrdersTable({ orders, onStatusChange }: OrdersTableProps) {
  const navigate = useNavigate()
  const [updatingId, setUpdatingId] = useState<string | null>(null)

  const handleStatusChange = async (id: string, newStatus: OrderStatus) => {
    setUpdatingId(id)
    await onStatusChange(id, newStatus)
    setUpdatingId(null)
  }

  const allowableTransitions: Record<OrderStatus, OrderStatus[]> = {
    PENDING: ['CONFIRMED', 'CANCELLED'],
    CONFIRMED: ['SHIPPED', 'CANCELLED'],
    SHIPPED: ['DELIVERED', 'RETURNED'],
    DELIVERED: ['RETURNED'],
    CANCELLED: [],
    RETURNED: [],
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
      <Table>
        <TableHeader className="bg-slate-50/50">
          <TableRow className="border-slate-100 hover:bg-transparent">
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 px-6">
              Order Details
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6">
              Customer
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 text-right">
              Total Value
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 text-center">
              Payment
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 text-center">
              Fulfillment
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 text-right">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => {
            const itemCount = order.items.reduce((acc, item) => acc + item.quantity, 0)
            const isUpdating = updatingId === order.id
            const availableTransitions = allowableTransitions[order.orderStatus]

            return (
              <TableRow
                key={order.id}
                className={`group border-slate-100 hover:bg-slate-50/50 transition-colors cursor-pointer ${isUpdating ? 'opacity-50 pointer-events-none' : ''}`}
              >
                <TableCell
                  className="py-5 px-6"
                  onClick={() => navigate(`/erp/orders/${order.id}`)}
                >
                  <div>
                    <p className="font-black text-slate-900 text-sm">{order.id}</p>
                    <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-widest flex items-center gap-1">
                      {format(new Date(order.date), 'MMM dd, yyyy HH:mm')}
                      <span>&middot;</span>
                      <Layers size={10} className="text-slate-300" />
                      {itemCount} Items
                    </p>
                  </div>
                </TableCell>

                <TableCell className="py-5" onClick={() => navigate(`/erp/orders/${order.id}`)}>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
                      <User size={14} />
                    </div>
                    <div>
                      <span className="text-sm font-bold text-slate-700 block">
                        {order.customer.name}
                      </span>
                      <span className="text-[10px] font-bold text-slate-400 tracking-wider hidden sm:block truncate max-w-[150px]">
                        {order.customer.shippingAddress}
                      </span>
                    </div>
                  </div>
                </TableCell>

                <TableCell
                  className="py-5 text-right font-black text-slate-900"
                  onClick={() => navigate(`/erp/orders/${order.id}`)}
                >
                  ₹{order.totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </TableCell>

                <TableCell
                  className="py-5 text-center"
                  onClick={() => navigate(`/erp/orders/${order.id}`)}
                >
                  <span
                    className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-sm border ${
                      order.paymentStatus === 'PAID'
                        ? 'text-emerald-600 bg-emerald-50 border-emerald-100'
                        : order.paymentStatus === 'COD'
                          ? 'text-blue-600 bg-blue-50 border-blue-100'
                          : order.paymentStatus === 'FAILED'
                            ? 'text-rose-600 bg-rose-50 border-rose-100'
                            : 'text-amber-600 bg-amber-50 border-amber-100'
                    }`}
                  >
                    {order.paymentStatus}
                  </span>
                </TableCell>

                <TableCell
                  className="py-5 text-center"
                  onClick={() => navigate(`/erp/orders/${order.id}`)}
                >
                  <OrderStatusBadge status={order.orderStatus} />
                </TableCell>

                <TableCell className="py-5 text-right px-6">
                  <div className="flex items-center justify-end gap-2">
                    {availableTransitions.length > 0 && (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 text-[11px] font-bold tracking-widest uppercase rounded-lg"
                          >
                            Update
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40 rounded-xl">
                          {availableTransitions.map((status) => (
                            <DropdownMenuItem
                              key={status}
                              onClick={() => handleStatusChange(order.id, status)}
                              className="text-xs font-bold"
                            >
                              Move to {status}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => navigate(`/erp/orders/${order.id}`)}
                      className="h-8 w-8 rounded-full hover:bg-slate-100 text-slate-400 hover:text-indigo-600"
                    >
                      <ArrowRight size={16} />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
