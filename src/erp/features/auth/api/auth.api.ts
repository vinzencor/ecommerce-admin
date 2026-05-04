import api from '@/lib/axios'

export const loginERP = async (data: Record<string, unknown>) => {
  const response = await api.post('/erp/login', data)
  return response.data
}

export const logoutERP = async () => {
  const response = await api.post('/erp/logout')
  return response.data
}

export const refreshERPToken = async () => {
  const response = await api.post('/erp/refresh-token', { refreshToken: '' })
  return response.data
}
