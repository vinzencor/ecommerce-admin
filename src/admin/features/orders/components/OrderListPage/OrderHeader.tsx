import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'

interface OrderHeaderProps {
  totalOrders: number
}

export default function OrderHeader({ totalOrders }: OrderHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Orders</h1>
        <p className="text-gray-500 font-medium mt-1">
          Showing {totalOrders} total orders in your store
        </p>
      </div>

      <Button
        variant="outline"
        className="h-11 px-6 rounded-xl border-gray-200 font-bold hover:bg-gray-50 transition-all active:scale-[0.98]"
      >
        <Download className="w-5 h-5 mr-2 text-gray-500" />
        Export CSV
      </Button>
    </div>
  )
}
