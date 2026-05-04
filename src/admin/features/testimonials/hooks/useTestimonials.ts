import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getTestimonials,
  toggleTestimonialStatus,
  deleteTestimonial,
  getTestimonialById,
  createTestimonial,
  updateTestimonial,
  type Testimonial,
} from '../api/testimonials.api'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

export function useTestimonials(params: {
  search?: string
  status?: string
  rating?: string
  page?: number
  limit?: number
}) {
  return useQuery({
    queryKey: ['testimonials', params],
    queryFn: () => getTestimonials(params),
  })
}

export function useTestimonial(id: string) {
  return useQuery({
    queryKey: ['testimonial', id],
    queryFn: () => getTestimonialById(id),
    enabled: !!id,
  })
}

export function useCreateTestimonial() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  return useMutation({
    mutationFn: (data: Omit<Testimonial, 'id' | 'createdAt'>) => createTestimonial(data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['testimonials'] })
      toast.success(data.message)
      navigate('/admin/testimonials')
    },
    onError: () => {
      toast.error('Failed to create testimonial')
    },
  })
}

export function useUpdateTestimonial() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Testimonial> }) =>
      updateTestimonial(id, data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['testimonials'] })
      queryClient.invalidateQueries({ queryKey: ['testimonial'] })
      toast.success(data.message)
      navigate('/admin/testimonials')
    },
    onError: () => {
      toast.error('Failed to update testimonial')
    },
  })
}

export function useUpdateTestimonialStatus() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: 'active' | 'inactive' }) =>
      toggleTestimonialStatus(id, status),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['testimonials'] })
      toast.success(data.message)
    },
    onError: () => {
      toast.error('Failed to update status')
    },
  })
}

export function useDeleteTestimonial() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteTestimonial(id),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['testimonials'] })
      toast.success(data.message)
    },
    onError: () => {
      toast.error('Failed to delete testimonial')
    },
  })
}
