import api from '@/lib/axios'

export type RefundStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'REFUNDED'

export interface Refund {
  id: string
  orderId: string
  userId: string
  userName: string
  userEmail: string
  amount: number
  reason: string
  status: RefundStatus
  createdAt: string
}

export const getAllRefunds = async () => {
  const response = await api.get('/admin/refunds/all')
  return response.data
}

export const getRefunds = async (page = 1, limit = 10, search = '', status = 'all') => {
  const response = await api.get('/admin/refunds/all', { params: { page, limit, search, status } })
  return response.data
}

export const getRefundById = async (id: string) => {
  const response = await api.get(`/admin/refunds/${id}`)
  return response.data
}

export const processRefund = async (id: string, status: string) => {
  const response = await api.patch(`/admin/refunds/${id}/status`, { status })
  return response.data
}

export const updateRefundStatus = async (id: string, status: RefundStatus) => {
  const response = await api.patch(`/admin/refunds/${id}/status`, { status })
  return response.data
}
