import api from '@/lib/axios'

export const getAllTickets = async () => {
  const response = await api.get('/admin/support/tickets')
  return response.data
}

export const getTicketDetails = async (id: string) => {
  const response = await api.get(`/admin/support/tickets/${id}`)
  return response.data
}

export const updateTicketStatus = async (id: string, status: string) => {
  const response = await api.patch(`/admin/support/tickets/${id}/status`, { status })
  return response.data
}

export const replyToTicket = async (id: string, message: string) => {
  const response = await api.post(`/admin/support/tickets/${id}/reply`, { message })
  return response.data
}
