import api from '@/lib/axios'

export interface ReturnRequest {
  id: string
  orderId: string
  orderNumber?: string
  customerName: string
  returnDate: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'REFUNDED' | 'RETURN_REQUESTED' | 'RETURNED'
  reason: string
  type: 'CANCEL' | 'RETURN'
}

export interface ReturnListResponse {
  success: boolean
  message: string
  data: any[]
}

export const getReturnRequests = async (): Promise<ReturnListResponse> => {
  const response = await api.get('/admin/refunds/all')
  return response.data
}

export const getReturnById = async (id: string): Promise<{ success: boolean; data: any }> => {
  const response = await api.get(`/admin/refunds/${id}`)
  return response.data
}

export const updateReturnStatus = async (id: string, status: string): Promise<any> => {
  const response = await api.patch(`/admin/refunds/${id}/process`, { status })
  return response.data
}
