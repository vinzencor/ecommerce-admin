import api from '@/lib/axios'

export const getAllTestimonials = async () => {
  const response = await api.get('/admin/testimonials/all')
  return response.data
}

export const createTestimonial = async (data: any) => {
  const response = await api.post('/admin/testimonials', data)
  return response.data
}

export const updateTestimonialStatus = async (id: string, isActive: boolean) => {
  const response = await api.patch(`/admin/testimonials/${id}/status`, { isActive })
  return response.data
}

export const deleteTestimonial = async (id: string) => {
  const response = await api.delete(`/admin/testimonials/${id}`)
  return response.data
}
