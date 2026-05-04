import api from '@/lib/axios'

export interface ReturnReason {
  id: string
  reason: string
  type: 'CANCEL' | 'RETURN'
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface ReturnReasonResponse {
  success: boolean
  message: string
  data: ReturnReason[]
}

export interface SingleReturnReasonResponse {
  success: boolean
  message: string
  data: ReturnReason
}

export const getReturnReasons = async (type?: string, isActive?: boolean): Promise<ReturnReasonResponse> => {
  const params = new URLSearchParams()
  if (type) params.append('type', type)
  if (isActive !== undefined) params.append('isActive', String(isActive))
  
  const response = await api.get(`/admin/return-reasons?${params.toString()}`)
  return response.data
}

export const createReturnReason = async (data: Partial<ReturnReason>): Promise<SingleReturnReasonResponse> => {
  const response = await api.post('/admin/return-reasons', data)
  return response.data
}

export const updateReturnReason = async (id: string, data: Partial<ReturnReason>): Promise<SingleReturnReasonResponse> => {
  const response = await api.patch(`/admin/return-reasons/${id}`, data)
  return response.data
}

export const deleteReturnReason = async (id: string): Promise<{ success: boolean; message: string }> => {
  const response = await api.delete(`/admin/return-reasons/${id}`)
  return response.data
}
