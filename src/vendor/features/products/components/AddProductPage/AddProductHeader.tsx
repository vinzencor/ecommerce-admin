import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'

interface AddProductHeaderProps {
  isEdit: boolean
  productName: string
}

export default function AddProductHeader({ isEdit, productName }: AddProductHeaderProps) {
  const navigate = useNavigate()

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/vendor/products')}
          className="h-10 w-10 p-0 rounded-xl hover:bg-white hover:shadow-sm"
        >
          <ChevronLeft size={20} className="text-gray-500" />
        </Button>
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">
            {isEdit ? 'Edit Product' : 'Create Product'}
          </h1>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">
            {productName || 'New Inventory Item'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          onClick={() => navigate('/vendor/products')}
          className="font-bold text-gray-500 rounded-xl"
        >
          Discard
        </Button>
      </div>
    </div>
  )
}
