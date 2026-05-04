import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2, Save, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useNavigate } from 'react-router-dom'
import ImageUpload from '@/admin/components/shared/ImageUpload'
import { testimonialSchema, type TestimonialFormValues } from '../../schemas/testimonial.schema'

import { type Testimonial } from '../../api/testimonials.api'

interface TestimonialFormProps {
  initialData?: Testimonial
  onSubmit: (data: Omit<Testimonial, 'id' | 'createdAt'>) => void
  isLoading?: boolean
}

export default function TestimonialForm({
  initialData,
  onSubmit,
  isLoading,
}: TestimonialFormProps) {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<TestimonialFormValues>({
    resolver: zodResolver(testimonialSchema),
    defaultValues: initialData
      ? {
          ...initialData,
          rating: String(initialData.rating),
        }
      : {
          name: '',
          avatar: '',
          message: '',
          rating: '5',
          status: 'active',
        },
  })

  const onFormSubmit = (values: TestimonialFormValues) => {
    onSubmit({
      ...values,
      rating: Number(values.rating),
    })
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm transition-all hover:shadow-md duration-500">
        <div className="md:col-span-8 space-y-6">
          {/* Author Name */}
          <div className="space-y-2">
            <Label className="text-gray-900 font-bold ml-1">Author Name</Label>
            <Input
              placeholder="Enter author name"
              {...register('name')}
              className={`h-11 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-gray-900/10 font-medium ${
                errors.name ? 'ring-2 ring-red-500' : ''
              }`}
            />
            {errors.name && (
              <span className="text-red-500 text-xs ml-1">{errors.name.message}</span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Rating */}
            <div className="space-y-2">
              <Label className="text-gray-900 font-bold ml-1">Rating</Label>
              <Controller
                name="rating"
                control={control}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger className="h-11 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-gray-900/10 font-medium">
                      <SelectValue placeholder="Select rating" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      <SelectItem value="5">5 Stars</SelectItem>
                      <SelectItem value="4">4 Stars</SelectItem>
                      <SelectItem value="3">3 Stars</SelectItem>
                      <SelectItem value="2">2 Stars</SelectItem>
                      <SelectItem value="1">1 Star</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.rating && (
                <span className="text-red-500 text-xs ml-1">{errors.rating.message}</span>
              )}
            </div>

            {/* Status */}
            <div className="space-y-2">
              <Label className="text-gray-900 font-bold ml-1">Status</Label>
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger className="h-11 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-gray-900/10 font-medium">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.status && (
                <span className="text-red-500 text-xs ml-1">{errors.status.message}</span>
              )}
            </div>
          </div>
        </div>

        {/* Avatar Section */}
        <div className="md:col-span-4 space-y-2">
          <Label className="text-gray-900 font-bold ml-1">Author Avatar</Label>
          <Controller
            name="avatar"
            control={control}
            render={({ field }) => (
              <ImageUpload
                value={field.value}
                onChange={(file) => field.onChange(file)}
                onRemove={() => field.onChange(null)}
                label="Author Avatar"
                description="Upload profile picture"
              />
            )}
          />
          {errors.avatar && (
            <span className="text-red-500 text-xs ml-1">{errors.avatar.message?.toString()}</span>
          )}
        </div>

        {/* Testimonial Message */}
        <div className="space-y-2 md:col-span-12 pt-4 border-t border-gray-50">
          <Label className="text-gray-900 font-bold ml-1">Testimonial Message</Label>
          <Textarea
            placeholder="Enter the testimonial message..."
            {...register('message')}
            rows={5}
            className={`bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-gray-900/10 font-medium resize-none ${
              errors.message ? 'ring-2 ring-red-500' : ''
            }`}
          />
          {errors.message && (
            <span className="text-red-500 text-xs ml-1">{errors.message.message}</span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => navigate('/admin/testimonials')}
          className="h-12 px-6 rounded-xl font-bold border-gray-100 hover:bg-gray-50 text-gray-500"
        >
          <X size={18} className="mr-2" />
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isLoading}
          className="h-12 px-8 bg-gray-900 hover:bg-black text-white font-bold rounded-xl shadow-[0_8px_20px_rgba(0,0,0,0.1)] transition-all active:scale-[0.98]"
        >
          {isLoading ? (
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          ) : (
            <Save size={18} className="mr-2" />
          )}
          {initialData ? 'Update Testimonial' : 'Save Testimonial'}
        </Button>
      </div>
    </form>
  )
}
