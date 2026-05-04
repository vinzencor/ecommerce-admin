import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Printer, ChevronLeft, MoreVertical } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface OrderSummaryProps {
  orderNumber: string
  date: string
  status: string
  statusColor: string
  onStatusChange: (status: string) => void
}

export default function OrderSummary({
  orderNumber,
  date,
  status,
  statusColor,
  onStatusChange,
}: OrderSummaryProps) {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col gap-6 mb-8">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-xl bg-white border border-gray-100 shadow-sm transition-all hover:bg-gray-50 active:scale-95"
          onClick={() => navigate('/vendor/orders')}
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
          className="h-11 px-6 rounded-xl border-gray-200 font-bold hover:bg-gray-50 transition-all active:scale-[0.98]"
        >
          <Printer className="w-5 h-5 mr-2 text-gray-500" />
          Print Invoice
        </Button>

        <div className="w-48">
          <Select value={status} onValueChange={onStatusChange}>
            <SelectTrigger className="bg-gray-900 text-white hover:bg-black font-bold h-11 px-6 rounded-xl shadow-[0_8px_20px_rgba(0,0,0,0.2)] transition-all active:scale-[0.98] border-none">
              <SelectValue placeholder="Update Status" />
            </SelectTrigger>
            <SelectContent className="rounded-2xl border-gray-100 shadow-xl overflow-hidden p-1">
              <SelectItem
                value="PENDING"
                className="rounded-xl font-bold py-2.5 focus:bg-yellow-50 focus:text-yellow-700"
              >
                Pending
              </SelectItem>
              <SelectItem
                value="CONFIRMED"
                className="rounded-xl font-bold py-2.5 focus:bg-blue-50 focus:text-blue-700"
              >
                Confirmed
              </SelectItem>
              <SelectItem
                value="PROCESSING"
                className="rounded-xl font-bold py-2.5 focus:bg-purple-50 focus:text-purple-700"
              >
                Processing
              </SelectItem>
              <SelectItem
                value="SHIPPED"
                className="rounded-xl font-bold py-2.5 focus:bg-indigo-50 focus:text-indigo-700"
              >
                Shipped
              </SelectItem>
              <SelectItem
                value="DELIVERED"
                className="rounded-xl font-bold py-2.5 focus:bg-emerald-50 focus:text-emerald-700"
              >
                Delivered
              </SelectItem>
              <SelectItem
                value="CANCELLED"
                className="rounded-xl font-bold py-2.5 focus:bg-rose-50 focus:text-rose-700"
              >
                Cancelled
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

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
