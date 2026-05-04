import api from '@/lib/axios'

export const loginAdmin = async (data: Record<string, unknown>) => {
  const response = await api.post('/admin/login', data)
  return response.data
}

export const logoutAdmin = async () => {
  const response = await api.post('/admin/logout')
  return response.data
}

export const refreshToken = async () => {
  const response = await api.post('/admin/refresh-token')
  return response.data
}
