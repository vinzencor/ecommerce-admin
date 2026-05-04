import api from '@/lib/axios'

export interface VendorCommission {
  vendorId: string
  vendorName: string
  vendorEmail: string
  commissionPercentage: number
  totalOrders: number
  totalCommission: number
  lastUpdated: string
}


export const getAllCommissions = async () => {
  const response = await api.get('/admin/commissions/all')
  return response.data
}

export const getCommissionStats = async () => {
  const response = await api.get('/admin/commissions/stats')
  return response.data
}

export const getVendorCommissions = async (search = '', vendorFilter = 'all') => {
  const response = await api.get('/admin/commissions/vendors', { params: { search, vendorFilter } })
  return response.data
}

export const updateCommissionRate = async (vendorId: string, percentage: number) => {
  const response = await api.patch(`/admin/commissions/vendors/${vendorId}`, { percentage })
  return response.data
}

export const getAvailableVendors = async () => {
  const response = await api.get('/admin/commissions/available-vendors')
  return response.data
}

export const addCommissionRate = async (vendorId: string, percentage: number) => {
  const response = await api.post('/admin/commissions/vendors', { vendorId, percentage })
  return response.data
}
