import { RefreshCw, Undo2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ReturnHeaderProps {
  totalReturns: number
}

export default function ReturnHeader({ totalReturns }: ReturnHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-gray-900 rounded-2xl shadow-lg shadow-gray-200">
          <Undo2 className="text-white" size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Return And Exchanges</h1>
          <p className="text-gray-500 font-medium">
            Manage and track customer return and exchange requests
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">
            Total Returns
          </p>
          <p className="text-xl font-bold text-gray-900 leading-none">{totalReturns}</p>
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
