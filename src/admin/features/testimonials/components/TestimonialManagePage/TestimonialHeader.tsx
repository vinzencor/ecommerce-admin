import { MessageSquare, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'

export default function TestimonialHeader() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-1">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-gray-900 rounded-2xl shadow-lg shadow-gray-200">
          <MessageSquare className="text-white" size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Testimonials</h1>
          <p className="text-gray-500 font-medium">Manage and moderate customer feedback</p>
        </div>
      </div>

      <Button
        onClick={() => navigate('/admin/testimonials/add')}
        className="h-12 px-6 bg-gray-900 hover:bg-black text-white font-bold rounded-xl shadow-[0_8px_20px_rgba(0,0,0,0.1)] transition-all active:scale-[0.98]"
      >
        <Plus size={18} className="mr-2" />
        Add Testimonial
      </Button>
    </div>
  )
}
