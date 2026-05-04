import api from '@/lib/axios'

export const getAdminOrders = async () => {
  const response = await api.get('/admin/orders')
  return response.data.data
}

export const getAdminOrderDetails = async (id: string) => {
  const response = await api.get(`/admin/orders/${id}`)
  return response.data.data
}

export const updateOrderStatus = async (id: string, status: string) => {
  const response = await api.patch(`/admin/orders/${id}/status`, { status })
  return response.data.data
}
