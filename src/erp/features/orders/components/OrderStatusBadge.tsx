import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { type OrderStatus } from '../api/orders.api'

interface OrderStatusBadgeProps {
  status: OrderStatus
  className?: string
}

export default function OrderStatusBadge({ status, className }: OrderStatusBadgeProps) {
  const statusStyles: Record<OrderStatus, string> = {
    PENDING: 'bg-amber-50 text-amber-600',
    CONFIRMED: 'bg-blue-50 text-blue-600',
    SHIPPED: 'bg-indigo-50 text-indigo-600',
    DELIVERED: 'bg-emerald-50 text-emerald-600',
    CANCELLED: 'bg-slate-100 text-slate-500',
    RETURNED: 'bg-rose-50 text-rose-600',
  }

  return (
    <Badge
      className={cn(
        'border-none rounded-md px-2.5 py-1 text-[10px] font-black uppercase tracking-widest hover:none',
        statusStyles[status],
        className
      )}
    >
      {status}
    </Badge>
  )
}
