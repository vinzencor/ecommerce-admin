import api from '@/lib/axios'

export const getAllPages = async () => {
  const response = await api.get('/admin/cms')
  return response.data
}

export const getPageById = async (id: string) => {
  const response = await api.get(`/admin/cms/details/${id}`)
  return response.data
}


export const createPage = async (data: any) => {
  const response = await api.post('/admin/cms', data)
  return response.data
}

export const updatePage = async (id: string, data: any) => {
  const response = await api.put(`/admin/cms/${id}`, data)
  return response.data
}

export const deletePage = async (id: string) => {
  const response = await api.delete(`/admin/cms/${id}`)
  return response.data
}

export const getPageBySlug = async (slug: string) => {
  const response = await api.get(`/cms/${slug}`)
  return response.data
}

export const getFaqs = async (type: 'customer' | 'vendor' = 'customer') => {
  const response = await api.get('/admin/cms/faqs', {
    params: { type },
  })
  return response.data
}

export const getFaqById = async (id: string) => {
  const response = await api.get(`/admin/cms/faqs/${id}`)
  return response.data
}

export const createFaq = async (data: any) => {
  const response = await api.post('/admin/cms/faqs', data)
  return response.data
}

export const updateFaq = async (id: string, data: any) => {
  const response = await api.put(`/admin/cms/faqs/${id}`, data)
  return response.data
}

export const deleteFaq = async (id: string) => {
  const response = await api.delete(`/admin/cms/faqs/${id}`)
  return response.data
}
