import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Settings2 } from 'lucide-react'
import { useCommissionRates } from '../hooks/useCommissions'

export default function CommissionRatesModal() {
  const { data: rates, isLoading } = useCommissionRates()

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="h-11 px-5 rounded-2xl border-slate-100 bg-white shadow-sm font-bold text-slate-600 hover:text-slate-900 transition-all flex items-center gap-2"
        >
          <Settings2 size={18} />
          View Rates
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[400px] rounded-3xl border-none shadow-2xl p-8">
        <DialogHeader>
          <DialogTitle className="text-2xl font-black text-slate-900 tracking-tight">
            Commission Rates
          </DialogTitle>
          <p className="text-sm text-slate-500 mt-1">Global category-level platform deductions.</p>
        </DialogHeader>

        {isLoading ? (
          <div className="py-8 text-center text-sm font-bold text-slate-400">Loading rates...</div>
        ) : (
          <div className="mt-4 space-y-2">
            {rates?.map((rate) => (
              <div
                key={rate.category}
                className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100"
              >
                <span className="text-sm font-bold text-slate-700">{rate.category}</span>
                <span className="text-sm font-black text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">
                  {rate.rate}%
                </span>
              </div>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
