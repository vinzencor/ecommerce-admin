import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Printer, ChevronLeft, MoreVertical } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { generateInvoicePDF } from '@/admin/lib/invoice'

interface OrderSummaryProps {
  order: any
}

export default function OrderSummary({
  order,
}: OrderSummaryProps) {
  const { orderNumber, date, status, statusColor } = order
  const navigate = useNavigate()

  return (
    <div className="flex flex-col gap-6 mb-8">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-xl bg-white border border-gray-100 shadow-sm transition-all hover:bg-gray-50 active:scale-95"
          onClick={() => navigate('/admin/orders')}
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">{orderNumber}</h1>
            <Badge className={`rounded-lg font-bold border ${statusColor} shadow-none px-3 py-1`}>
              {status}
            </Badge>
          </div>
          <p className="text-gray-500 font-medium mt-1">Placed on {date}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          onClick={() => generateInvoicePDF(order)}
          className="h-11 px-6 rounded-xl border-gray-200 font-bold hover:bg-gray-50 transition-all active:scale-[0.98]"
        >
          <Printer className="w-5 h-5 mr-2 text-gray-500" />
          Print Invoice
        </Button>
        <Button className="bg-gray-900 hover:bg-black text-white font-bold rounded-xl shadow-[0_8px_20px_rgba(0,0,0,0.2)] h-11 px-6 transition-all active:scale-[0.98]">
          Update Status
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-11 w-11 rounded-xl border border-gray-100 bg-white"
        >
          <MoreVertical className="w-5 h-5 text-gray-500" />
        </Button>
      </div>
    </div>
  )
}
