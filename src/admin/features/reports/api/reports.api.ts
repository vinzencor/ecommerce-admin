import api from '@/lib/axios'

export const getSalesReport = async (startDate?: string, endDate?: string) => {
  const response = await api.get('/admin/reports/sales', { params: { startDate, endDate } })
  return response.data.data
}

export const getOrdersReport = async (startDate?: string, endDate?: string) => {
  const response = await api.get('/admin/reports/orders', { params: { startDate, endDate } })
  return response.data.data
}

export const getUsersReport = async (startDate?: string, endDate?: string) => {
  const response = await api.get('/admin/reports/users', { params: { startDate, endDate } })
  return response.data.data
}

export const getProductsReport = async (startDate?: string, endDate?: string) => {
  const response = await api.get('/admin/reports/products', { params: { startDate, endDate } })
  return response.data.data
}

export const getVendorsReport = async (startDate?: string, endDate?: string) => {
  const response = await api.get('/admin/reports/vendors', { params: { startDate, endDate } })
  return response.data.data
}

export const getCouponsReport = async (startDate?: string, endDate?: string) => {
  const response = await api.get('/admin/reports/coupons', { params: { startDate, endDate } })
  return response.data.data
}
export const getDashboardSummary = async () => {
  const response = await api.get('/admin/reports/sales')
  return response.data.data
}
