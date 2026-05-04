import { useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Clock,
  CheckCircle2,
  XCircle,
  Package,
  Loader2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useReturnDetail, useReturnActions } from '../hooks/useReturns'
import { toast } from 'sonner'

export default function ReturnViewPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: response, isLoading } = useReturnDetail(id)
  const { updateStatus } = useReturnActions()

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="animate-spin text-neutral-300" size={48} />
        <p className="text-neutral-500 font-bold uppercase tracking-widest animate-pulse">Loading Details...</p>
      </div>
    )
  }

  const data = response?.data
  if (!data) return <div className="p-8 text-center">Request not found.</div>

  const handleStatusUpdate = async (status: string) => {
    try {
      await updateStatus.mutateAsync({ id: data.id, status })
      toast.success(`Request marked as ${status.toLowerCase()}`)
    } catch (err) {
      toast.error('Failed to update status')
    }
  }

  return (
    <div className="mx-auto min-h-screen animate-in fade-in duration-500 pb-10">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full hover:bg-white hover:shadow-sm h-10 w-10 border border-gray-100"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={20} />
        </Button>

        <div>
          <h1 className="text-2xl font-bold text-gray-900">Return & Cancellation Details</h1>
          <p className="text-gray-500 font-medium">
            {data.type === 'CANCEL' ? '✕ Cancellation' : '↩ Return'} Request · ID: #{data.id.substring(0, 8)}
          </p>
        </div>

        {data.status === 'PENDING' && (
          <div className="ml-auto flex gap-3">
            <Button
              variant="outline"
              disabled={updateStatus.isPending}
              className="rounded-xl border-red-200 text-red-600 hover:bg-red-50"
              onClick={() => handleStatusUpdate('REJECTED')}
            >
              <XCircle size={18} className="mr-2" /> Reject
            </Button>

            <Button 
              className="rounded-xl bg-gray-900 hover:bg-black text-white"
              disabled={updateStatus.isPending}
              onClick={() => handleStatusUpdate('APPROVED')}
            >
              <CheckCircle2 size={18} className="mr-2" /> Approve
            </Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Items */}
          <Card className="border-gray-100 shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="bg-gray-50/50 border-b border-gray-100">
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Package size={20} className="text-gray-400" />
                Order Items
              </CardTitle>
            </CardHeader>

            <CardContent className="p-0">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-50">
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">
                      Item Name
                    </th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 text-center">Qty</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 text-right">Price</th>
                  </tr>
                </thead>

                <tbody>
                  {data.order?.items.map((item: any, idx: number) => (
                    <tr key={idx}>
                      <td className="px-6 py-4 font-semibold">{item.variant?.product?.name || 'Product'}</td>
                      <td className="px-6 py-4 text-center">{item.quantity}</td>
                      <td className="px-6 py-4 text-right font-bold">
                        ₹{item.price.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>

                <tfoot>
                  <tr className="bg-gray-50/30">
                    <td colSpan={2} className="px-6 py-4 font-bold">
                      Requested Refund Amount
                    </td>
                    <td className="px-6 py-4 text-right text-xl font-bold">
                      ₹{data.amount.toLocaleString()}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </CardContent>
          </Card>

          {/* Reason */}
          <Card className="border-gray-100 shadow-sm rounded-2xl">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Reason for {data.type === 'CANCEL' ? 'Cancellation' : 'Return'}</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="p-4 bg-gray-50 rounded-xl border">
                <p className="text-gray-700">{data.reason}</p>
              </div>
            </CardContent>
          </Card>

          {data.images && data.images.length > 0 && (
            <Card className="border-gray-100 shadow-sm rounded-2xl">
              <CardHeader>
                <CardTitle className="text-lg font-bold">Supporting Images</CardTitle>
              </CardHeader>

              <CardContent>
                <div className="grid grid-cols-3 gap-3">
                  {data.images.map((img: string, idx: number) => (
                    <div
                      key={idx}
                      className="rounded-xl overflow-hidden border shadow-sm aspect-square cursor-pointer"
                      onClick={() => window.open(img, '_blank')}
                    >
                      <img
                        src={img}
                        alt={`return-${idx}`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="border-gray-100 shadow-sm rounded-2xl">
            <CardHeader>
              <CardTitle>Status & Information</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500 font-medium">Status</span>
                <Badge className={`
                  px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider
                  ${data.status === 'APPROVED' ? 'bg-green-50 text-green-600' : 
                    data.status === 'REJECTED' ? 'bg-red-50 text-red-600' : 
                    'bg-yellow-50 text-yellow-600'}
                `}>
                  {data.status === 'PENDING' && <Clock size={12} className="mr-1 inline" />}
                  {data.status}
                </Badge>
              </div>

              <div className="flex justify-between">
                <span className="text-sm text-gray-500 font-medium">Date Requested</span>
                <span className="font-bold">{new Date(data.createdAt).toLocaleDateString()}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-sm text-gray-500 font-medium">Order Number</span>
                <span className="font-bold">#{data.order?.orderNumber}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-100 shadow-sm rounded-2xl">
            <CardHeader>
              <CardTitle>Customer Details</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="font-bold text-gray-900">{data.order?.user?.name}</p>
              <p className="text-sm text-gray-500">{data.order?.user?.email}</p>
              <p className="text-sm mt-2 text-gray-700 font-medium">{data.order?.user?.phone}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
