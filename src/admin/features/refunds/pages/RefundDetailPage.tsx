import { useParams, useNavigate } from 'react-router-dom'
import {
  ChevronLeft,
  Calendar,
  User,
  Package,
  CreditCard,
  MessageSquare,
  AlertCircle,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useRefundDetails, useRefundActions } from '../hooks/useRefunds'
import { format } from 'date-fns'
import type { RefundStatus } from '../api/refund.api'

export default function RefundDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: refund, isLoading } = useRefundDetails(id)
  const { updateStatus, isPending } = useRefundActions()

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 pt-10">
        <div className="h-8 w-48 bg-gray-100 animate-pulse rounded-lg" />
        <div className="h-96 w-full bg-gray-100 animate-pulse rounded-3xl" />
      </div>
    )
  }

  if (!refund) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center space-y-4">
        <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-500">
          <AlertCircle size={32} />
        </div>
        <h2 className="text-xl font-black text-gray-900">Refund Not Found</h2>
        <Button onClick={() => navigate('/admin/refunds')} variant="ghost" className="font-bold">
          Back to Refunds
        </Button>
      </div>
    )
  }

  const handleStatusChange = (status: RefundStatus) => {
    updateStatus.mutate({ id: refund.id, status })
  }

  return (
    <div className="max-w-4xl mx-auto pb-20 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/admin/refunds')}
            className="rounded-xl border border-gray-100 shadow-sm bg-white"
          >
            <ChevronLeft size={20} />
          </Button>
          <div>
            <h1 className="text-2xl font-black text-gray-900 uppercase tracking-tight">
              Refund Details
            </h1>
            <p className="text-gray-500 font-bold text-sm uppercase tracking-widest">
              ID: {refund.id}
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          {refund.status === 'PENDING' && (
            <Button
              onClick={() => handleStatusChange('APPROVED')}
              disabled={isPending}
              className="rounded-xl font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-100"
            >
              Approve Refund
            </Button>
          )}
          {(refund.status === 'PENDING' || refund.status === 'APPROVED') && (
            <>
              <Button
                onClick={() => handleStatusChange('REFUNDED')}
                disabled={isPending}
                className="rounded-xl font-bold bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-100"
              >
                Mark Refunded
              </Button>
              <Button
                onClick={() => handleStatusChange('REJECTED')}
                disabled={isPending}
                variant="outline"
                className="rounded-xl font-bold border-red-100 text-red-600 hover:bg-red-50"
              >
                Reject
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Details */}
        <div className="md:col-span-2 space-y-6">
          <Card className="rounded-[32px] border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.03)] overflow-hidden">
            <CardHeader className="border-b border-gray-50 bg-gray-50/30">
              <CardTitle className="text-sm font-black uppercase tracking-widest text-gray-500">
                Refund Information
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Reason for Refund
                  </p>
                  <div className="flex items-start gap-3 pt-1">
                    <MessageSquare size={16} className="text-gray-400 mt-1" />
                    <p className="font-bold text-gray-900 leading-relaxed">{refund.reason}</p>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Refund Amount
                  </p>
                  <div className="flex items-center gap-3 pt-1">
                    <CreditCard size={16} className="text-gray-400" />
                    <p className="text-2xl font-black text-gray-900">
                      ₹{refund.amount.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-50 space-y-4">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50/50 border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-gray-900 shadow-sm">
                      <Package size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                        Order Reference
                      </p>
                      <p className="font-bold text-gray-900">{refund.orderId}</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="font-black text-[10px] uppercase tracking-widest text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                    onClick={() => navigate(`/admin/orders/${refund.orderId}`)}
                  >
                    View Order
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="rounded-[32px] border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.03)] overflow-hidden">
            <CardHeader className="border-b border-gray-50">
              <CardTitle className="text-sm font-black uppercase tracking-widest text-gray-500">
                Customer Info
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gray-900 flex items-center justify-center text-white font-black text-lg shadow-xl shadow-gray-200">
                  {refund.userName.charAt(0)}
                </div>
                <div>
                  <p className="font-black text-gray-900">{refund.userName}</p>
                  <p className="text-xs font-bold text-gray-500">{refund.userEmail}</p>
                </div>
              </div>
              <Button
                variant="outline"
                className="w-full rounded-xl font-bold border-gray-100 text-gray-600 hover:bg-gray-50"
                onClick={() => navigate(`/admin/users/${refund.userId}`)}
              >
                <User size={16} className="mr-2" />
                User Profile
              </Button>
            </CardContent>
          </Card>

          <Card className="rounded-[32px] border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.03)] overflow-hidden">
            <CardHeader className="border-b border-gray-50">
              <CardTitle className="text-sm font-black uppercase tracking-widest text-gray-500">
                Timeline
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400">
                  <Calendar size={16} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Requested on
                  </p>
                  <p className="text-sm font-bold text-gray-900">
                    {format(new Date(refund.createdAt), 'dd MMMM, yyyy')}
                  </p>
                  <p className="text-[10px] text-gray-400 font-medium">
                    {format(new Date(refund.createdAt), 'hh:mm a')}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
