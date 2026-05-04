import { ArrowLeft, Tag } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'

interface AddBrandHeaderProps {
  title?: string
  subtitle?: string
}

export function AddBrandHeader({
  title = 'Onboard New Brand',
  subtitle = 'Register a brand to categorize your products',
}: AddBrandHeaderProps) {
  const navigate = useNavigate()

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4 text-black ">
        <Button
          variant="ghost"
          className="rounded-full h-11 w-11 p-0 hover:bg-gray-100 text-gray-500"
          onClick={() => navigate('/admin/brands')}
        >
          <ArrowLeft size={22} />
        </Button>
        <div className="p-2.5 bg-gray-900 rounded-2xl shadow-lg ring-4 ring-gray-900/10">
          <Tag className="text-white" size={20} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{title}</h1>
          <p className="text-sm text-gray-500 font-medium">{subtitle}</p>
        </div>
      </div>
    </div>
  )
}
