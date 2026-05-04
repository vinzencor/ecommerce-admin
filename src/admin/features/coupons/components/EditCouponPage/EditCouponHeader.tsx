import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'

interface EditCouponHeaderProps {
  title?: string
  description?: string
}

export default function EditCouponHeader({
  title = 'Edit Coupon',
  description = 'Modify an existing discount code',
}: EditCouponHeaderProps) {
  const navigate = useNavigate()

  return (
    <div className="flex items-center justify-between mb-8">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-xl bg-white border border-gray-100 shadow-sm transition-all hover:bg-gray-50 active:scale-95"
          onClick={() => navigate('/admin/coupons')}
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">{title}</h1>
          <p className="text-gray-500 font-medium">{description}</p>
        </div>
      </div>
    </div>
  )
}
