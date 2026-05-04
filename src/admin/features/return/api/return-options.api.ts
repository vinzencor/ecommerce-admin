import api from '@/lib/axios'

export interface ReturnOption {
  id: string
  reason: string
  status: 'Active' | 'Inactive'
  createdAt: string
  type?: 'CANCEL' | 'RETURN'
}

export interface ReturnOptionResponse {
  success: boolean
  message: string
  data: ReturnOption[]
}

export const getReturnOptions = async (search = ''): Promise<ReturnOptionResponse> => {
  const response = await api.get('/admin/return-reasons')
  
  let data = response.data.data.map((item: any) => ({
    id: item.id,
    reason: item.reason,
    status: item.isActive ? 'Active' : 'Inactive',
    createdAt: item.createdAt,
    type: item.type
  }))

  if (search) {
    const s = search.toLowerCase()
    data = data.filter((item: any) => item.reason.toLowerCase().includes(s))
  }

  return {
    success: true,
    message: 'Return options fetched successfully',
    data: data,
  }
}

export const addReturnOption = async (
  reason: string,
  isActive: boolean
): Promise<{ success: boolean; message: string }> => {
  const response = await api.post('/admin/return-reasons', {
    reason,
    isActive,
    type: 'RETURN' // Default to return for this legacy API
  })
  return response.data
}

export const updateReturnOption = async (
  id: string,
  reason: string,
  isActive: boolean
): Promise<{ success: boolean; message: string }> => {
  const response = await api.patch(`/admin/return-reasons/${id}`, {
    reason,
    isActive
  })
  return response.data
}

export const deleteReturnOption = async (id: string): Promise<{ success: boolean; message: string }> => {
  const response = await api.delete(`/admin/return-reasons/${id}`)
  return response.data
}
