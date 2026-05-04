import { ShoppingCart, ChevronRight } from 'lucide-react'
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
    id: '#VN-4421',
    date: 'Feb 12, 2024',
    customer: 'John Doe',
    amount: '$142.00',
    commission: '$21.30',
    status: 'completed',
  },
  {
    id: '#VN-4398',
    date: 'Feb 10, 2024',
    customer: 'Alice Smith',
    amount: '$89.00',
    commission: '$13.35',
    status: 'processing',
  },
  {
    id: '#VN-4312',
    date: 'Feb 05, 2024',
    customer: 'Bob Wilson',
    amount: '$240.50',
    commission: '$36.08',
    status: 'refunded',
  },
]

export default function VendorOrders() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-gray-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShoppingCart size={20} className="text-gray-900" />
          <h3 className="text-lg font-bold text-gray-900">Sales Transactions</h3>
        </div>
        <p className="text-sm font-bold text-gray-500">{orders.length} transactions</p>
      </div>

      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="hover:bg-transparent border-gray-100">
            <TableHead className="font-bold text-gray-600 pl-6">ID</TableHead>
            <TableHead className="font-bold text-gray-600">Date</TableHead>
            <TableHead className="font-bold text-gray-600">Customer</TableHead>
            <TableHead className="font-bold text-gray-600">Amount</TableHead>
            <TableHead className="font-bold text-gray-600">Comm.</TableHead>
            <TableHead className="font-bold text-gray-600">Status</TableHead>
            <TableHead className="text-right pr-6 font-bold text-gray-600">Action</TableHead>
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
              <TableCell className="text-sm font-bold text-gray-900">{order.customer}</TableCell>
              <TableCell className="text-sm font-bold text-gray-900">{order.amount}</TableCell>
              <TableCell className="text-sm font-bold text-gray-900">{order.commission}</TableCell>
              <TableCell>
                <Badge
                  variant="secondary"
                  className={`
                    px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider
                    ${
                      order.status === 'completed'
                        ? 'bg-green-50 text-green-600 border-green-100'
                        : order.status === 'refunded'
                          ? 'bg-red-50 text-red-600 border-red-100'
                          : 'bg-gray-100 text-gray-900 border-gray-200'
                    }
                  `}
                >
                  {order.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right pr-6">
                <Button
                  variant="ghost"
                  size="sm"
                  className="group h-8 w-8 p-0 rounded-full hover:bg-white hover:shadow-sm"
                >
                  <ChevronRight
                    size={16}
                    className="text-gray-400 group-hover:text-black transition-colors"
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
