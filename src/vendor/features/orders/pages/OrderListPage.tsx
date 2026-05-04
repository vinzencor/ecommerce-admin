import { useState } from 'react'
import OrderHeader from '../components/OrderListPage/OrderHeader'
import OrderFilter from '../components/OrderListPage/OrderFilter'
import OrderList from '../components/OrderListPage/OrderList'
import OrderPagination from '../components/OrderListPage/OrderPagination'
import type { Order } from '../components/OrderListPage/OrderList'

// Dummy Data
const DUMMY_ORDERS: Order[] = [
  {
    id: '1',
    orderNumber: '#ORD-98234',
    customerName: 'Rahul Sharma',
    date: 'Mar 12, 2024',
    totalAmount: 4599,
    paymentMethod: 'ONLINE',
    status: 'DELIVERED',
  },
  {
    id: '2',
    orderNumber: '#ORD-98235',
    customerName: 'Priya Patel',
    date: 'Mar 13, 2024',
    totalAmount: 1250,
    paymentMethod: 'COD',
    status: 'PROCESSING',
  },
  {
    id: '3',
    orderNumber: '#ORD-98236',
    customerName: 'Amit Singh',
    date: 'Mar 13, 2024',
    totalAmount: 890,
    paymentMethod: 'ONLINE',
    status: 'PENDING',
  },
  {
    id: '4',
    orderNumber: '#ORD-98237',
    customerName: 'Sneha Reddy',
    date: 'Mar 11, 2024',
    totalAmount: 2300,
    paymentMethod: 'ONLINE',
    status: 'SHIPPED',
  },
  {
    id: '5',
    orderNumber: '#ORD-98238',
    customerName: 'Vikram Mehta',
    date: 'Mar 10, 2024',
    totalAmount: 560,
    paymentMethod: 'COD',
    status: 'CANCELLED',
  },
  {
    id: '6',
    orderNumber: '#ORD-98239',
    customerName: 'Anjali Gupta',
    date: 'Mar 09, 2024',
    totalAmount: 12400,
    paymentMethod: 'ONLINE',
    status: 'DELIVERED',
  },
]

export default function OrderListPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [page, setPage] = useState(1)

  // Filter logic (Dummy)
  const filteredOrders = DUMMY_ORDERS.filter((order) => {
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

      <OrderList orders={paginatedOrders} page={page} />

      {totalPages > 1 && (
        <OrderPagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      )}
    </div>
  )
}
