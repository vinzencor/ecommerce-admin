import { ChevronLeft, Edit3 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'

interface ProductDetailsHeaderProps {
  id: string
  name: string
  category: string
  brandName?: string
}

export default function ProductDetailsHeader({
  id,
  name,
  category,
  brandName,
}: ProductDetailsHeaderProps) {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 ">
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
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-black bg-gray-900 text-white px-2 py-0.5 rounded-full uppercase tracking-widest">
              {category}
            </span>
            {brandName && (
              <span className="text-[10px] font-black bg-gray-100 text-gray-900 px-2 py-0.5 rounded-full uppercase tracking-widest border border-gray-200">
                {brandName}
              </span>
            )}
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              ID: {id}
            </span>
          </div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight leading-tight">{name}</h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          onClick={() => navigate(`/vendor/products/edit/${id}`)}
          className="rounded-xl font-bold border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center gap-2"
        >
          <Edit3 size={16} />
          Edit
        </Button>
      </div>
    </div>
  )
}
