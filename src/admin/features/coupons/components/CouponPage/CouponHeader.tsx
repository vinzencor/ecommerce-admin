import { Plus, Ticket } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'

export default function CouponHeader() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-gray-900 rounded-2xl shadow-lg shadow-gray-200">
          <Ticket className="text-white" size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Coupon Management</h1>
          <p className="text-gray-500 font-medium">Create and manage your discount coupons</p>
        </div>
      </div>
      <Button
        onClick={() => navigate('/admin/coupons/add')}
        className="bg-gray-900 hover:bg-black text-white font-bold h-12 px-6 rounded-2xl shadow-lg shadow-gray-200 transition-all active:scale-95 group"
      >
        <Plus className="mr-2 w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
        Create Coupon
      </Button>
    </div>
  )
}
