import api from '@/lib/axios'

export const getAllPayouts = async () => {
  const response = await api.get('/admin/payouts/all')
  return response.data
}

export const processPayout = async (id: string, data: { status: string; transactionId?: string }) => {
  const response = await api.patch(`/admin/payouts/${id}/process`, data)
  return response.data
}
