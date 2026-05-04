import { Package, ChevronRight } from 'lucide-react'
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

const orders = [
  {
    id: '#ORD-9921',
    date: 'Jan 24, 2024',
    status: 'delivered',
    total: '$420.00',
    items: 3,
  },
  {
    id: '#ORD-9844',
    date: 'Dec 12, 2023',
    status: 'cancelled',
    total: '$52.00',
    items: 1,
  },
  {
    id: '#ORD-9712',
    date: 'Nov 05, 2023',
    status: 'delivered',
    total: '$1,240.50',
    items: 5,
  },
]

export default function UserOrders() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-gray-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Package size={20} className="text-indigo-500" />
          <h3 className="text-lg font-bold text-gray-900">Order History</h3>
        </div>
        <p className="text-sm font-bold text-gray-500">{orders.length} total orders</p>
      </div>

      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="hover:bg-transparent border-gray-100">
            <TableHead className="font-bold text-gray-600 pl-6">Order ID</TableHead>
            <TableHead className="font-bold text-gray-600">Date</TableHead>
            <TableHead className="font-bold text-gray-600">Status</TableHead>
            <TableHead className="font-bold text-gray-600">Items</TableHead>
            <TableHead className="font-bold text-gray-600">Total</TableHead>
            <TableHead className="text-right pr-6 font-bold text-gray-600">Details</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow
              key={order.id}
              className="hover:bg-gray-50/50 transition-colors border-gray-50"
            >
              <TableCell className="font-bold text-gray-900 pl-6">{order.id}</TableCell>
              <TableCell className="text-sm font-medium text-gray-600">{order.date}</TableCell>
              <TableCell>
                <Badge
                  variant="secondary"
                  className={`
                    px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider
                    ${
                      order.status === 'delivered'
                        ? 'bg-green-50 text-green-600 border-green-100'
                        : order.status === 'cancelled'
                          ? 'bg-red-50 text-red-600 border-red-100'
                          : 'bg-blue-50 text-blue-600 border-blue-100'
                    }
                  `}
                >
                  {order.status}
                </Badge>
              </TableCell>
              <TableCell className="text-sm font-bold text-gray-900">{order.items}</TableCell>
              <TableCell className="text-sm font-bold text-gray-900">{order.total}</TableCell>
              <TableCell className="text-right pr-6">
                <Button
                  variant="ghost"
                  size="sm"
                  className="group h-8 w-8 p-0 rounded-full hover:bg-white hover:shadow-sm"
                >
                  <ChevronRight
                    size={16}
                    className="text-gray-400 group-hover:text-blue-600 transition-colors"
                  />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
