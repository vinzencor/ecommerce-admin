import api from '@/lib/axios'

export const loginVendor = async (data: Record<string, unknown>) => {
  const response = await api.post('/vendor/login', data)
  return response.data
}

export const logoutVendor = async () => {
  const response = await api.post('/vendor/logout')
  return response.data
}

export const refreshVendorToken = async () => {
  const response = await api.post('/vendor/refresh-token')
  return response.data
}
