import api from '@/lib/axios'
import type { Product } from '../../products/api/product.api'
export type { Product }

export interface Deal {
  id: string
  productId: string
  date: string
  startTime: string
  endTime: string
  discountValue: number
  discountType: 'PERCENTAGE' | 'FLAT'
  isActive: boolean
  createdAt: string
  updatedAt: string
  product?: Product
}

export interface DealListResponse {
  success: boolean
  message: string
  data: {
    deals: Deal[]
    total: number
  }
}

export interface DealResponse {
  success: boolean
  message: string
  data: Deal
}

export interface CreateDealData {
  productId: string
  date: string
  startTime: string
  endTime: string
  discountValue: number
  discountType: 'PERCENTAGE' | 'FLAT'
  isActive?: boolean
}

export const getDeals = async (
  search = '',
  isActive?: boolean,
  fromDate?: string,
  toDate?: string
): Promise<DealListResponse> => {
  const params = new URLSearchParams()
  if (search) params.append('search', search)
  if (isActive !== undefined) params.append('isActive', String(isActive))
  if (fromDate) params.append('fromDate', fromDate)
  if (toDate) params.append('toDate', toDate)

  const response = await api.get(`/deals?${params.toString()}`)
  return response.data
}

export const getDealById = async (id: string): Promise<DealResponse> => {
  const response = await api.get(`/deals/${id}`)
  return response.data
}

export const getTodayDeal = async (): Promise<DealResponse> => {
  const response = await api.get('/deals/today')
  return response.data
}

export const createDeal = async (data: CreateDealData): Promise<DealResponse> => {
  const response = await api.post('/deals', data)
  return response.data
}

export const updateDeal = async (
  id: string,
  data: Partial<CreateDealData>
): Promise<DealResponse> => {
  const response = await api.patch(`/deals/${id}`, data)
  return response.data
}

export const deleteDeal = async (id: string): Promise<{ success: boolean; message: string }> => {
  const response = await api.delete(`/deals/${id}`)
  return response.data
}

export const toggleDealStatus = async (
  id: string,
  isActive: boolean
): Promise<{ success: boolean; message: string }> => {
  const response = await api.patch(`/deals/toggle-status/${id}`, { isActive })
  return response.data
}
