import { useOrders, useOrderStats, useUpdateOrderStatus } from '../hooks/useOrders'
import OrderStatsView from '../components/OrderStats'
import OrdersTable from '../components/OrdersTable'
import { Skeleton } from '@/components/ui/skeleton'
import { PackageOpen } from 'lucide-react'
import { toast } from 'sonner'
import { type OrderStatus } from '../api/orders.api'

export default function OrdersPage() {
  const { data: orders, isLoading: ordersLoading } = useOrders()
  const { data: stats, isLoading: statsLoading } = useOrderStats()
  const updateStatusMutation = useUpdateOrderStatus()

  const handleStatusChange = async (id: string, newStatus: OrderStatus) => {
    try {
      await updateStatusMutation.mutateAsync({ id, status: newStatus })
      toast.success(`Order ${id} is now ${newStatus}`)
    } catch {
      toast.error('Failed to update order status')
    }
  }

  const isLoading = ordersLoading || statsLoading

  if (isLoading) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <Skeleton className="h-10 w-64 rounded-xl" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-3xl" />
          ))}
        </div>
        <Skeleton className="h-[600px] w-full rounded-3xl" />
      </div>
    )
  }

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-200">
              <PackageOpen className="text-white" size={20} />
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Order Management</h1>
          </div>
          <p className="text-sm text-slate-500 font-medium ml-13">
            Track fulfillment, manage returns, and oversee the platform order lifecycle
          </p>
        </div>
      </div>

      {/* Stats Summary */}
      {stats && <OrderStatsView stats={stats} />}

      {/* Orders Grid */}
      <div className="space-y-6">
        <h3 className="text-lg font-black text-slate-900 tracking-tight">Recent Orders</h3>
        {orders && <OrdersTable orders={orders} onStatusChange={handleStatusChange} />}
      </div>
    </div>
  )
}
