import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Wallet,
  CheckCircle2,
  XCircle,
  Clock,
  Activity,
  Building2,
  Store,
  ChevronDown,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export default function PaymentDetailsPage() {
  const { id } = useParams()

  // Using dummy data directly here for now, matching id '1'
  const [payoutDetails, setPayoutDetails] = useState({
    id: id || '1',
    txnId: '#TXN-98234',
    orderId: '#ORD-2001',
    vendorName: 'Tech Electro Store',
    vendorEmail: 'contact@techelectro.com',
    vendorPhone: '+91 98765 43210',
    date: 'Mar 15, 2024, 10:30 AM',
    orderAmount: '₹5,000',
    commissionPercentage: '10%',
    commissionAmount: '₹500',
    netAmount: '₹4,500',
    method: 'Bank Transfer',
    bankDetails: {
      accountName: 'Tech Electro Pvt Ltd',
      accountNumber: 'XXXX-XXXX-1234',
      ifsc: 'HDFC0001234',
      bankName: 'HDFC Bank',
    },
    status: 'PAID' as 'PENDING' | 'PROCESSING' | 'PAID' | 'FAILED',
    remarks: 'Processed successfully to vendor.',
  })

  const handleStatusChange = (newStatus: 'PENDING' | 'PROCESSING' | 'PAID' | 'FAILED') => {
    setPayoutDetails({ ...payoutDetails, status: newStatus })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PAID':
        return (
          <Badge className="bg-green-50 text-green-600 border-green-100 hover:bg-green-50 px-3 py-1 text-xs uppercase font-bold">
            <CheckCircle2 size={12} className="mr-1.5" />
            Paid
          </Badge>
        )
      case 'FAILED':
        return (
          <Badge className="bg-red-50 text-red-600 border-red-100 hover:bg-red-50 px-3 py-1 text-xs uppercase font-bold">
            <XCircle size={12} className="mr-1.5" />
            Failed
          </Badge>
        )
      case 'PROCESSING':
        return (
          <Badge className="bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-50 px-3 py-1 text-xs uppercase font-bold">
            <Activity size={12} className="mr-1.5" />
            Processing
          </Badge>
        )
      default:
        return (
          <Badge className="bg-yellow-50 text-yellow-600 border-yellow-100 hover:bg-yellow-50 px-3 py-1 text-xs uppercase font-bold">
            <Clock size={12} className="mr-1.5" />
            Pending
          </Badge>
        )
    }
  }

  return (
    <div className="mx-auto min-h-screen animate-in fade-in duration-500 pb-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Link to="/admin/payouts">
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 text-gray-500 hover:text-gray-900 transition-all"
            >
              <ArrowLeft size={18} />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 flex items-center gap-3">
              Vendor Payout Details {getStatusBadge(payoutDetails.status)}
            </h1>
            <p className="text-gray-500 text-sm font-medium mt-1">
              Transaction {payoutDetails.txnId}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="rounded-xl font-semibold border-gray-200 bg-white shadow-sm"
              >
                Change Status <ChevronDown size={16} className="ml-2 text-gray-500" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40 rounded-xl p-2">
              <DropdownMenuItem
                onClick={() => handleStatusChange('PENDING')}
                className="rounded-lg font-medium cursor-pointer text-yellow-600 focus:text-yellow-700 focus:bg-yellow-50"
              >
                Set to Pending
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleStatusChange('PROCESSING')}
                className="rounded-lg font-medium cursor-pointer text-blue-600 focus:text-blue-700 focus:bg-blue-50"
              >
                Set to Processing
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleStatusChange('PAID')}
                className="rounded-lg font-medium cursor-pointer text-green-600 focus:text-green-700 focus:bg-green-50"
              >
                Set to Paid
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleStatusChange('FAILED')}
                className="rounded-lg font-medium cursor-pointer text-red-600 focus:text-red-700 focus:bg-red-50"
              >
                Set to Failed
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center justify-between">
              <span className="flex items-center">
                <Wallet className="mr-2 text-gray-400" size={20} />
                Payout Summary
              </span>
              <span className="text-sm font-medium text-gray-500 border border-gray-200 px-3 py-1 rounded-full">
                Order: {payoutDetails.orderId}
              </span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-sm text-gray-500 font-medium mb-1">Total Order Amt</p>
                <p className="text-xl font-bold text-gray-900">{payoutDetails.orderAmount}</p>
              </div>
              <div className="bg-red-50 p-4 rounded-xl text-red-600">
                <p className="text-sm font-medium mb-1 flex justify-between">
                  Commission <span>{payoutDetails.commissionPercentage}</span>
                </p>
                <p className="text-xl font-bold">- {payoutDetails.commissionAmount}</p>
              </div>
              <div className="bg-green-50 p-4 rounded-xl text-green-700">
                <p className="text-sm font-medium mb-1">Net Payout</p>
                <p className="text-xl font-bold">{payoutDetails.netAmount}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
              <div>
                <p className="text-sm text-gray-500 font-medium mb-1">Date & Time</p>
                <p className="text-base font-semibold text-gray-900">{payoutDetails.date}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium mb-1">Payment Method</p>
                <p className="text-base font-semibold text-gray-900 uppercase tracking-tight text-[12px] bg-gray-50 px-2 py-1 rounded-md inline-block">
                  {payoutDetails.method}
                </p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm text-gray-500 font-medium mb-1">Remarks</p>
                <p className="text-base font-medium text-gray-700">{payoutDetails.remarks}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
              <Building2 className="mr-2 text-gray-400" size={20} />
              Bank Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-500 font-medium mb-1">Account Holder</p>
                <p className="text-base font-semibold text-gray-900">
                  {payoutDetails.bankDetails.accountName}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium mb-1">Bank Name</p>
                <p className="text-base font-semibold text-gray-900">
                  {payoutDetails.bankDetails.bankName}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium mb-1">Account Number</p>
                <p className="text-base font-semibold text-gray-900">
                  {payoutDetails.bankDetails.accountNumber}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium mb-1">IFSC Code</p>
                <p className="text-base font-semibold text-gray-900">
                  {payoutDetails.bankDetails.ifsc}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar info */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
              <Store className="mr-2 text-gray-400" size={20} />
              Vendor Info
            </h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 font-medium mb-1">Store Name</p>
                <p className="text-base font-semibold text-gray-900">{payoutDetails.vendorName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium mb-1">Email</p>
                <p className="text-base font-semibold text-gray-900">{payoutDetails.vendorEmail}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium mb-1">Phone</p>
                <p className="text-base font-semibold text-gray-900">{payoutDetails.vendorPhone}</p>
              </div>
            </div>
            <Link to="/admin/vendors/1">
              <Button
                variant="outline"
                className="w-full mt-6 rounded-xl font-semibold border-gray-200"
              >
                View Vendor Profile
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
