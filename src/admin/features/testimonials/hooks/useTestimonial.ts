import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as testimonialApi from '../api/testimonial.api'
import { toast } from 'sonner'

export const useAllTestimonials = () => {
  return useQuery({
    queryKey: ['admin-testimonials'],
    queryFn: testimonialApi.getAllTestimonials,
  })
}

export const useCreateTestimonial = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: testimonialApi.createTestimonial,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-testimonials'] })
      toast.success('Testimonial created successfully')
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to create testimonial')
    }
  })
}

export const useUpdateTestimonialStatus = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) => 
      testimonialApi.updateTestimonialStatus(id, isActive),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-testimonials'] })
      toast.success('Testimonial status updated')
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to update status')
    }
  })
}

export const useDeleteTestimonial = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => testimonialApi.deleteTestimonial(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-testimonials'] })
      toast.success('Testimonial deleted successfully')
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to delete testimonial')
    }
  })
}
