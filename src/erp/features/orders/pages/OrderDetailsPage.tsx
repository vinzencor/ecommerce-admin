import { useParams, useNavigate } from 'react-router-dom'
import { useOrderDetails } from '../hooks/useOrders'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft, User, MapPin, Phone, Mail, Package, Store } from 'lucide-react'
import OrderStatusBadge from '../components/OrderStatusBadge'
import { format } from 'date-fns'

export default function OrderDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: order, isLoading } = useOrderDetails(id)

  if (isLoading) {
    return (
      <div className="space-y-8 animate-in fade-in py-6">
        <Skeleton className="h-8 w-40 rounded-xl" />
        <Skeleton className="h-64 w-full rounded-3xl" />
        <Skeleton className="h-96 w-full rounded-3xl" />
      </div>
    )
  }

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <Package size={64} className="text-slate-200 mb-4" />
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Order Not Found</h2>
        <p className="text-slate-500 mt-2">
          The order you are looking for does not exist or has been removed.
        </p>
        <Button onClick={() => navigate('/erp/orders')} className="mt-6 rounded-xl">
          Back to Orders
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate('/erp/orders')}
            className="w-10 h-10 rounded-xl border-slate-200 hover:bg-slate-50"
          >
            <ArrowLeft size={18} />
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">{order.id}</h1>
              <OrderStatusBadge status={order.orderStatus} />
            </div>
            <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">
              Placed {format(new Date(order.date), "MMMM dd, yyyy 'at' HH:mm")}
            </p>
          </div>
        </div>

        <div className="text-right">
          <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">
            Total Amount
          </p>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            ₹{order.totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </h2>
          <span
            className={`inline-block mt-1 text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-sm border ${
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
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Customer Details */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="rounded-3xl border-slate-100 bg-white shadow-sm overflow-hidden flex flex-col h-full">
            <div className="px-6 py-5 border-b border-slate-50 bg-slate-50/50 flex items-center gap-3">
              <User size={18} className="text-slate-400" />
              <h3 className="font-black text-slate-900 tracking-tight">Customer Information</h3>
            </div>
            <div className="p-6 space-y-6 flex-1">
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">
                  Name
                </p>
                <p className="text-sm font-bold text-slate-700">{order.customer.name}</p>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">
                  Contact
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                    <Mail size={14} className="text-slate-400" />
                    {order.customer.email}
                  </div>
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                    <Phone size={14} className="text-slate-400" />
                    {order.customer.phone}
                  </div>
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="text-slate-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">
                      Shipping Address
                    </p>
                    <p className="text-sm font-bold text-slate-700 leading-relaxed">
                      {order.customer.shippingAddress}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Vendor Breakdown */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Store size={20} className="text-indigo-600" /> Vendor Fulfillment Split
          </h3>

          <div className="space-y-6">
            {order.vendorSplit.map((split, index) => (
              <Card
                key={split.vendorId}
                className="rounded-3xl border-slate-100 bg-white shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-2"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'both' }}
              >
                <div className="px-6 py-4 border-b border-slate-50 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      Vendor #{split.vendorId}
                    </p>
                    <h4 className="font-black text-slate-900 tracking-tight">{split.vendorName}</h4>
                  </div>
                  <div className="flex gap-4 sm:text-right">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                        Subtotal
                      </p>
                      <p className="text-sm font-bold text-slate-700">
                        ₹{split.subtotal.toLocaleString('en-IN')}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400">
                        ERP Cut
                      </p>
                      <p className="text-sm font-bold text-indigo-600">
                        ₹{split.erpCut.toLocaleString('en-IN')}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-emerald-400">
                        Payout Value
                      </p>
                      <p className="text-sm font-bold text-emerald-600">
                        ₹{split.vendorCut.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-0">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50/30">
                      <tr>
                        <th className="text-left font-black text-slate-400 uppercase tracking-widest text-[10px] py-4 px-6">
                          Item
                        </th>
                        <th className="text-center font-black text-slate-400 uppercase tracking-widest text-[10px] py-4">
                          Qty
                        </th>
                        <th className="text-right font-black text-slate-400 uppercase tracking-widest text-[10px] py-4">
                          Price
                        </th>
                        <th className="text-right font-black text-slate-400 uppercase tracking-widest text-[10px] py-4 px-6">
                          Total
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {split.items.map((item) => (
                        <tr key={item.productId} className="hover:bg-slate-50/50">
                          <td className="py-4 px-6">
                            <p className="font-bold text-slate-700">{item.productName}</p>
                            <p className="text-[10px] text-slate-400 font-bold tracking-widest mt-0.5">
                              SKU: {item.sku}
                            </p>
                          </td>
                          <td className="py-4 text-center font-bold text-slate-600">
                            {item.quantity}
                          </td>
                          <td className="py-4 text-right text-slate-500 font-medium">
                            ₹{item.unitPrice.toLocaleString('en-IN')}
                          </td>
                          <td className="py-4 px-6 text-right font-bold text-slate-700">
                            ₹{item.totalPrice.toLocaleString('en-IN')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
