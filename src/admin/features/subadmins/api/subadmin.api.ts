import api from '@/lib/axios'

export const getAllAdmins = async () => {
  const response = await api.get('/admin/management')
  return response.data
}

export const createSubadmin = async (data: any) => {
  const response = await api.post('/admin/management', data)
  return response.data
}

export const updateAdmin = async (id: string, data: any) => {
  const response = await api.put(`/admin/management/${id}`, data)
  return response.data
}

export const deleteAdmin = async (id: string) => {
  const response = await api.delete(`/admin/management/${id}`)
  return response.data
}
