import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface TitleCategoryHeaderProps {
  onAdd: () => void
}

export default function TitleCategoryHeader({ onAdd }: TitleCategoryHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Title Categories</h1>
        <p className="text-gray-500 font-medium mt-1">
          Manage your store's main product categories
        </p>
      </div>

      <Button
        onClick={onAdd}
        className="bg-gray-900 hover:bg-black text-white font-bold rounded-xl shadow-[0_8px_20px_rgba(0,0,0,0.2)] h-11 px-6 transition-all active:scale-[0.98]"
      >
        <Plus className="w-5 h-5 mr-2" />
        Add Title Category
      </Button>
    </div>
  )
}
