import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import OrderSummary from '../components/OrderDetailsPage/OrderSummary'
import CustomerProfile from '../components/OrderDetailsPage/CustomerProfile'
import OrderItemsTable from '../components/OrderDetailsPage/OrderItemsTable'
import OrderTimeline from '../components/OrderDetailsPage/OrderTimeline'
import { getAdminOrderDetails, updateOrderStatus } from '@/admin/features/orders/api/orders.api'
import { toast } from 'sonner'



export default function OrderDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const [order, setOrder] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrderDetails = async () => {
      try {
        setLoading(true)
        if (id) {
          const data = await getAdminOrderDetails(id)
          setOrder({
            ...data,
            date: new Date(data.createdAt).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric'
            }),
            statusColor: getStatusColor(data.status),
            customer: {
                name: data.customerName,
                email: data.customerEmail,
                phone: data.customerPhone
            },
            shippingAddress: {
                street: data.address?.street,
                city: data.address?.city,
                state: data.address?.state,
                zipCode: data.address?.pincode,
                country: data.address?.country
            },
            billingAddress: {
                street: data.address?.street,
                city: data.address?.city,
                state: data.address?.state,
                zipCode: data.address?.pincode,
                country: data.address?.country
            },
            subtotal: data.totalAmount,
            shipping: 0,
            tax: 0,
            total: data.totalAmount,
            refunds: data.refunds || []
          })
        }
      } catch (error) {
        console.error('Failed to fetch order details:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchOrderDetails()
  }, [id])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-100 text-yellow-700 border-yellow-200'
      case 'PROCESSING': return 'bg-blue-100 text-blue-700 border-blue-200'
      case 'SHIPPED': return 'bg-indigo-100 text-indigo-700 border-indigo-200'
      case 'DELIVERED': return 'bg-green-100 text-green-700 border-green-200'
      case 'CANCELLED': return 'bg-red-100 text-red-700 border-red-200'
      case 'RETURN_REQUESTED': return 'bg-orange-100 text-orange-700 border-orange-200'
      case 'RETURN_APPROVED': return 'bg-emerald-100 text-emerald-700 border-emerald-200'
      case 'RETURN_REJECTED': return 'bg-rose-100 text-rose-700 border-rose-200'
      case 'RETURNED': return 'bg-purple-100 text-purple-700 border-purple-200'
      default: return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  const handleStatusChange = async (newStatus: string) => {
    const loadingToast = toast.loading('Updating status...')
    try {
      if (id) {
        await updateOrderStatus(id, newStatus)
        setOrder({ ...order, status: newStatus, statusColor: getStatusColor(newStatus) })
        toast.success('Status updated successfully', { id: loadingToast })
      }
    } catch (error) {
      console.error('Failed to update status:', error)
      toast.error('Failed to update status', { id: loadingToast })
    }
  }


  if (loading) return <div className="p-8 text-center">Loading...</div>
  if (!order) return <div className="p-8 text-center">Order not found.</div>

  return (
    <div className="mx-auto min-h-screen animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8 px-4 md:px-8 lg:px-16 pt-8">
        <OrderSummary order={order} />
        
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-3 min-w-[240px]">
          <label className="text-[12px] font-bold text-gray-400 uppercase tracking-widest">Change Status</label>
          <select 
            value={order.status}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="w-full h-12 rounded-xl border-gray-100 bg-gray-50 px-4 font-bold text-gray-900 outline-none focus:border-gray-200 transition-all cursor-pointer appearance-none"
          >
            <option value="PENDING">Pending</option>
            <option value="PROCESSING">Processing</option>
            <option value="SHIPPED">Shipped</option>
            <option value="DELIVERED">Delivered</option>
            <option value="CANCELLED">Cancelled</option>
            <option value="RETURN_REQUESTED">Return Requested</option>
            <option value="RETURN_APPROVED">Return Approved</option>
            <option value="RETURN_REJECTED">Return Rejected</option>
            <option value="RETURNED">Returned</option>
          </select>
        </div>
      </div>

      {order.refunds && order.refunds.length > 0 && (
        <div className="px-4 md:px-8 lg:px-16 mb-8">
          <div className="bg-orange-50 border border-orange-100 p-6 rounded-2xl">
            <h3 className="text-orange-900 font-bold mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              {order.refunds[0].type === 'CANCEL' ? 'Cancellation' : 'Return'} Request Details
            </h3>
            <p className="text-orange-800 text-sm font-medium">
              Reason: <span className="font-bold">{order.refunds[0].reason}</span>
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {order.refunds[0].images?.map((img: string, i: number) => (
                <img key={i} src={img} alt="Return proof" className="w-20 h-20 object-cover rounded-lg border border-orange-200" />
              ))}
            </div>
          </div>
        </div>
      )}

      <OrderTimeline status={order.status} createdAt={order.createdAt} />

      <CustomerProfile
        customer={order.customer}
        shippingAddress={order.shippingAddress}
        billingAddress={order.billingAddress}
      />

      <OrderItemsTable
        items={order.items}
        subtotal={order.subtotal}
        shipping={order.shipping}
        tax={order.tax}
        total={order.total}
      />
    </div>
  )
}

