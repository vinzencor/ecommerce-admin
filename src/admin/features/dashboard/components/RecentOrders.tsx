import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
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
import { getAdminOrders } from '@/admin/features/orders/api/orders.api'

export default function RecentOrders() {
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true)
        const data = await getAdminOrders()
        setOrders(data.slice(0, 5)) // Show only top 5
      } catch (error) {
        console.error('Failed to fetch recent orders:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchOrders()
  }, [])

  const getStatusColor = (status: string) => {
    const s = status.toLowerCase()
    if (s === 'delivered' || s === 'completed') return 'bg-green-50 text-green-600 border-green-100'
    if (s === 'processing' || s === 'shipped') return 'bg-blue-50 text-blue-600 border-blue-100'
    return 'bg-amber-50 text-amber-600 border-amber-100'
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
      <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-white sticky top-0 z-10">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Recent Orders</h3>
          <p className="text-sm text-gray-500">Live tracking of incoming purchases</p>
        </div>
        <Button 
          onClick={() => navigate('/admin/orders')}
          variant="ghost" 
          size="sm" 
          className="text-blue-600 font-bold hover:bg-blue-50"
        >
          View All <ExternalLink size={14} className="ml-2" />
        </Button>
      </div>

      <div className="flex-1 overflow-x-auto">
        {loading ? (
           <div className="p-8 text-center text-gray-500">Loading...</div>
        ) : (
          <Table>
            <TableHeader className="bg-gray-50/50">
              <TableRow className="hover:bg-transparent border-gray-50">
                <TableHead className="font-bold text-gray-600 pl-6">ID</TableHead>
                <TableHead className="font-bold text-gray-600">Customer</TableHead>
                <TableHead className="font-bold text-gray-600 text-center">Status</TableHead>
                <TableHead className="font-bold text-gray-600">Amount</TableHead>
                <TableHead className="font-bold text-gray-600 text-right pr-6">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow
                  key={order.id}
                  className="hover:bg-gray-50/50 transition-colors border-gray-50 cursor-pointer"
                  onClick={() => navigate(`/admin/orders/${order.id}`)}
                >
                  <TableCell className="font-bold text-gray-900 pl-6">{order.orderNumber}</TableCell>
                  <TableCell className="font-medium text-gray-600">{order.customerName}</TableCell>
                  <TableCell className="text-center">
                    <Badge
                      variant="secondary"
                      className={`
                        px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider
                        ${getStatusColor(order.status)}
                      `}
                    >
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-bold text-gray-900">₹{order.totalAmount?.toLocaleString()}</TableCell>
                  <TableCell className="text-right text-gray-500 font-medium pr-6">
                    {new Date(order.date).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  )
}
