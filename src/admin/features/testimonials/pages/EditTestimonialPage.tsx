import { useParams, useNavigate } from 'react-router-dom'
import { ChevronLeft, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import TestimonialForm from '../components/TestimonialForm/TestimonialForm'
import { useTestimonial, useUpdateTestimonial } from '../hooks/useTestimonials'
import { type Testimonial } from '../api/testimonials.api'

export default function EditTestimonialPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data, isLoading } = useTestimonial(id || '')
  const { mutate: update, isPending: isUpdating } = useUpdateTestimonial()

  if (isLoading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-gray-900 animate-spin" />
      </div>
    )
  }

  const handleUpdate = (formData: Omit<Testimonial, 'id' | 'createdAt'>) => {
    if (id) {
      update({ id, data: formData })
    }
  }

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
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Edit Testimonial</h1>
            <p className="text-gray-500 font-medium">Update testimonial for {data?.data?.name}</p>
          </div>
        </div>
      </div>

      <TestimonialForm initialData={data?.data} onSubmit={handleUpdate} isLoading={isUpdating} />
    </div>
  )
}
