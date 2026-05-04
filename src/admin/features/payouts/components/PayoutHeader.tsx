import { RefreshCw, Wallet, Store } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'

interface PayoutHeaderProps {
  totalPayouts: number
}

export default function PayoutHeader({ totalPayouts }: PayoutHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-gray-900 rounded-2xl shadow-lg shadow-gray-200">
          <Wallet className="text-white" size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Vendor Payouts</h1>
          <p className="text-gray-500 font-medium">Manage and track vendor payout requests</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Link to="/admin/vendors">
          <Button className="h-12 px-4 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-xl">
            <Store size={18} className="mr-2" />
            Vendor Payouts
          </Button>
        </Link>
        <div className="bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">
            Total
          </p>
          <p className="text-xl font-bold text-gray-900 leading-none">{totalPayouts}</p>
        </div>
        <Button
          variant="outline"
          className="h-12 px-4 border-gray-200 hover:bg-gray-50 text-gray-600 font-semibold rounded-xl"
        >
          <RefreshCw size={18} className="mr-2" />
          Refresh
        </Button>
      </div>
    </div>
  )
}
