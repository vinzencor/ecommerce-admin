import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'
import TestimonialForm from '../components/TestimonialForm/TestimonialForm'
import { useCreateTestimonial } from '../hooks/useTestimonials'

export default function AddTestimonialPage() {
  const navigate = useNavigate()
  const { mutate: create, isPending } = useCreateTestimonial()

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-1">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/admin/testimonials')}
            className="h-10 w-10 p-0 rounded-xl hover:bg-white hover:shadow-sm ring-1 ring-gray-100"
          >
            <ChevronLeft size={20} className="text-gray-900" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Add Testimonial</h1>
            <p className="text-gray-500 font-medium">Create a new customer testimonial</p>
          </div>
        </div>
      </div>

      <TestimonialForm onSubmit={create} isLoading={isPending} />
    </div>
  )
}
