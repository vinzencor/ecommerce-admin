import { useState, useEffect } from 'react'
import OrderHeader from '../components/OrderListPage/OrderHeader'
import OrderFilter from '../components/OrderListPage/OrderFilter'
import OrderList from '../components/OrderListPage/OrderList'
import OrderPagination from '../components/OrderListPage/OrderPagination'
import type { Order } from '../components/OrderListPage/OrderList'
import { getAdminOrders } from '@/admin/features/orders/api/orders.api'

export default function OrderListPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [page, setPage] = useState(1)

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true)
        const data = await getAdminOrders()
        // Transform backend date if necessary
        const formattedOrders = data.map((order: any) => ({
          ...order,
          date: new Date(order.date).toLocaleDateString('en-US', {
            month: 'short',
            day: '2-digit',
            year: 'numeric',
          }),
        }))
        setOrders(formattedOrders)
      } catch (error) {
        console.error('Failed to fetch orders:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [])

  // Filter logic
  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus =
      statusFilter === 'all' || order.status.toLowerCase() === statusFilter.toLowerCase()

    return matchesSearch && matchesStatus
  })

  const limit = 10
  const totalPages = Math.ceil(filteredOrders.length / limit)
  const paginatedOrders = filteredOrders.slice((page - 1) * limit, page * limit)

  const handleReset = () => {
    setSearchTerm('')
    setStatusFilter('all')
    setPage(1)
  }

  return (
    <div className="mx-auto min-h-screen animate-in fade-in duration-500 pb-10">
      <OrderHeader totalOrders={filteredOrders.length} />

      <OrderFilter
        searchTerm={searchTerm}
        setSearchTerm={(val) => {
          setSearchTerm(val)
          setPage(1)
        }}
        statusFilter={statusFilter}
        setStatusFilter={(val) => {
          setStatusFilter(val)
          setPage(1)
        }}
        onReset={handleReset}
      />

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <OrderList orders={paginatedOrders} page={page} />
      )}

      {totalPages > 1 && (
        <OrderPagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      )}
    </div>
  )
}
