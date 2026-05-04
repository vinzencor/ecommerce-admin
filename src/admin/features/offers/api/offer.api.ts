import api from '@/lib/axios'
import type { Product } from '../../products/api/product.api'

export interface Offer {
  id: string
  title: string
  description: string
  discountType: 'PERCENTAGE' | 'FLAT'
  discountValue: number
  startDate: string
  endDate: string
  isActive: boolean
  createdAt: string
  updatedAt: string
  products?: Product[]
}

export interface OfferListResponse {
  success: boolean
  message: string
  data: Offer[]
}

export interface OfferResponse {
  success: boolean
  message: string
  data: Offer
}

export interface CreateOfferData {
  title: string
  description: string
  discountType: 'PERCENTAGE' | 'FLAT'
  discountValue: number
  startDate: string
  endDate: string
  productIds: string[]
}

export const getOffers = async (
  search?: string,
  isActive?: string | boolean,
  fromDate?: string,
  toDate?: string
): Promise<OfferListResponse> => {
  const params = new URLSearchParams()
  if (search) params.append('search', search)
  if (isActive !== undefined && isActive !== 'all') {
    params.append('isActive', isActive.toString())
  }
  if (fromDate) params.append('fromDate', fromDate)
  if (toDate) params.append('toDate', toDate)

  const response = await api.get(`/offers/all?${params.toString()}`)
  return response.data
}

export const getOfferById = async (id: string): Promise<OfferResponse> => {
  const response = await api.get(`/offers/${id}`)
  return response.data
}

export const createOffer = async (data: CreateOfferData): Promise<OfferResponse> => {
  const response = await api.post('/offers/create', data)
  return response.data
}

export const updateOffer = async (
  id: string,
  data: Partial<CreateOfferData>
): Promise<OfferResponse> => {
  const response = await api.put(`/offers/${id}`, data)
  return response.data
}

export const deleteOffer = async (id: string): Promise<{ success: boolean; message: string }> => {
  const response = await api.delete(`/offers/${id}`)
  return response.data
}

export const toggleOfferStatus = async (
  id: string,
  isActive: boolean
): Promise<{ success: boolean; message: string }> => {
  const response = await api.patch(`/offers/toggle-status/${id}`, { isActive })
  return response.data
}
