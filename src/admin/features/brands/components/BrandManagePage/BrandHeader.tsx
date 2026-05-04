import { Plus, Tag } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface BrandHeaderProps {
  onAdd: () => void
}

export default function BrandHeader({ onAdd }: BrandHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl flex items-center justify-center shadow-xl rotate-3 shadow-gray-200">
          <Tag className="text-white -rotate-3" size={28} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-1">Brand Management</h1>
          <p className="text-gray-500 font-medium">Manage and organize your product brands</p>
        </div>
      </div>

      <Button
        onClick={onAdd}
        className="h-14 px-8 bg-gray-900 hover:bg-black text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group"
      >
        <Plus size={20} className="mr-2 group-hover:rotate-90 transition-transform duration-300" />
        Add New Brand
      </Button>
    </div>
  )
}
