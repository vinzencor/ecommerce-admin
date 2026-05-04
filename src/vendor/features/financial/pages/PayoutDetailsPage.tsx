import { useParams, Link } from 'react-router-dom'
import {
  ArrowLeft,
  Wallet,
  CheckCircle2,
  XCircle,
  Clock,
  Activity,
  Building2,
  Receipt,
  Download,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { usePayoutDetail } from '../hooks/useFinancial'
import { format } from 'date-fns'

export default function PayoutDetailsPage() {
  const { id } = useParams()
  const { data, isLoading } = usePayoutDetail(id)
  const payout = data?.data

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PAID':
        return (
          <Badge className="bg-green-50 text-green-600 border-green-100 hover:bg-green-50 px-3 py-1 text-[10px] uppercase font-black tracking-widest leading-none">
            <CheckCircle2 size={12} className="mr-1.5" />
            Paid
          </Badge>
        )
      case 'FAILED':
        return (
          <Badge className="bg-red-50 text-red-600 border-red-100 hover:bg-red-50 px-3 py-1 text-[10px] uppercase font-black tracking-widest leading-none">
            <XCircle size={12} className="mr-1.5" />
            Failed
          </Badge>
        )
      case 'PROCESSING':
        return (
          <Badge className="bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-50 px-3 py-1 text-[10px] uppercase font-black tracking-widest leading-none">
            <Activity size={12} className="mr-1.5" />
            Processing
          </Badge>
        )
      default:
        return (
          <Badge className="bg-yellow-50 text-yellow-600 border-yellow-100 hover:bg-yellow-50 px-3 py-1 text-[10px] uppercase font-black tracking-widest leading-none">
            <Clock size={12} className="mr-1.5" />
            Pending
          </Badge>
        )
    }
  }

  if (isLoading) {
    return (
      <div className="h-96 flex items-center justify-center">
        <p className="text-gray-400 font-bold animate-pulse uppercase tracking-widest text-xs">
          Loading transaction details...
        </p>
      </div>
    )
  }

  if (!payout) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-400 uppercase tracking-widest">
          Statement not found
        </h2>
        <Link to="/vendor/financial" className="mt-4 block">
          <Button variant="link">Back to Financial</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto min-h-screen animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/vendor/financial">
            <Button
              variant="ghost"
              size="icon"
              className="h-12 w-12 bg-white border border-gray-100 rounded-2xl hover:bg-gray-50 text-gray-400 hover:text-gray-900 transition-all shadow-sm"
            >
              <ArrowLeft size={20} />
            </Button>
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-black tracking-tight text-gray-900 uppercase leading-none">
                Payout Statement
              </h1>
              {getStatusBadge(payout.status)}
            </div>
            <p className="text-gray-500 font-bold text-[10px] uppercase tracking-widest mt-2 px-1">
              Ref ID: <span className="text-gray-900">{payout.txnId}</span>
            </p>
          </div>
        </div>

        <Button
          variant="outline"
          className="h-12 px-6 rounded-2xl border-gray-100 font-bold hover:bg-gray-50 transition-all active:scale-[0.98] shadow-sm"
        >
          <Download className="w-5 h-5 mr-2 text-gray-500" />
          Download PDF
        </Button>
      </div>

      <div className="space-y-8">
        {/* Financial Breakdown Card */}
        <div className="bg-white rounded-[40px] border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-10">
          <h2 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-10 flex items-center">
            <Wallet className="mr-3 text-blue-500" size={18} />
            Financial Breakdown
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-gray-50/50 p-6 rounded-3xl border border-gray-100/50">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                Total Order Value
              </p>
              <p className="text-2xl font-black text-gray-900 tracking-tight">
                ₹{payout.orderAmount.toLocaleString()}
              </p>
            </div>
            <div className="bg-rose-50/30 p-6 rounded-3xl border border-rose-100/50">
              <p className="text-[10px] font-black text-rose-400 uppercase tracking-widest mb-2">
                Commission (10%)
              </p>
              <p className="text-2xl font-black text-rose-600 tracking-tight">
                - ₹{payout.commission.toLocaleString()}
              </p>
            </div>
            <div className="bg-emerald-50/40 p-6 rounded-3xl border border-emerald-100/50">
              <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-2">
                Net Settlement
              </p>
              <p className="text-2xl font-black text-emerald-600 tracking-tight underline underline-offset-4 decoration-emerald-200">
                ₹{payout.netAmount.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10 border-t border-gray-50">
            <div className="space-y-1">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                Order Reference
              </p>
              <div className="flex items-center gap-2">
                <Badge
                  variant="secondary"
                  className="bg-gray-900 text-white rounded-lg font-black text-[11px] px-3 py-1.5"
                >
                  {payout.orderId}
                </Badge>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-gray-400">
                  <Receipt size={16} />
                </Button>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                Settlement Date
              </p>
              <p className="text-sm font-black text-gray-900 tracking-tight">
                {format(new Date(payout.date), 'EEEE, dd MMMM yyyy')}
              </p>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                {format(new Date(payout.date), 'hh:mm a')} (IST)
              </p>
            </div>
            <div className="md:col-span-2 mt-4">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">
                Payout Remarks
              </p>
              <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-100/50 italic text-sm text-gray-600 font-medium leading-relaxed">
                "{payout.remarks}"
              </div>
            </div>
          </div>
        </div>

        {/* Bank Info Card */}
        <div className="bg-white rounded-[40px] border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-10">
          <h2 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-10 flex items-center">
            <Building2 className="mr-3 text-purple-500" size={18} />
            Bank Settlement Info
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-1">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">
                Account Name
              </p>
              <p className="text-sm font-black text-gray-900 tracking-tight uppercase">
                {payout.bankDetails?.accountName}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">
                Bank Partner
              </p>
              <p className="text-sm font-black text-gray-900 tracking-tight uppercase">
                {payout.bankDetails?.bankName}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">
                A/C Number
              </p>
              <p className="text-sm font-black text-gray-900 tracking-tight tabular-nums">
                {payout.bankDetails?.accountNumber}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">
                IFSC Code
              </p>
              <p className="text-sm font-black text-gray-900 tracking-tight uppercase">
                {payout.bankDetails?.ifsc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
