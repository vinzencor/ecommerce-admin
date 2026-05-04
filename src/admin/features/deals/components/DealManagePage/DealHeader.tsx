import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

interface DealHeaderProps {
  onAdd: () => void
}

export default function DealHeader({ onAdd }: DealHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Deal of the Day</h1>
        <p className="text-gray-500 font-medium mt-1">
          Schedule and manage unique daily deals for your top-performing products
        </p>
      </div>

      <Button
        onClick={onAdd}
        className="bg-gray-900 hover:bg-black text-white font-bold rounded-xl shadow-[0_8px_20px_rgba(0,0,0,0.15)] h-11 px-6 transition-all active:scale-[0.98]"
      >
        <Plus className="w-5 h-5 mr-2" />
        Schedule Deal
      </Button>
    </div>
  )
}
