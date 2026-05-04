import api from '@/lib/axios'

export interface VariantValue {
  id: string
  variantNameId: string
  value: string
  colorCode: string | null
  createdAt: string
}

export interface Variant {
  id: string
  name: string
  displayLabel: string
  inputType: 'SELECT' | 'TEXT' | 'COLOR'
  isActive: boolean
  createdAt: string
  values?: VariantValue[]
  categoryId?: string // legacy / single-value
  categoryIds?: string[] // new: from backend (array)
}

export interface VariantListResponse {
  success: boolean
  message: string
  data: {
    variants: Variant[]
    pagination: {
      total: number
      page: number
      limit: number
    }
  }
}

export interface VariantResponse {
  success: boolean
  message: string
  data: Variant
}

export interface VariantQueryParams {
  search?: string
  page?: number
  limit?: number
  isActive?: boolean | string
}

export const getVariants = async (params?: VariantQueryParams): Promise<VariantListResponse> => {
  const response = await api.get('/variants', { params })
  return response.data
}

export const getVariantById = async (id: string): Promise<VariantResponse> => {
  const response = await api.get(`/variants/${id}`)
  return response.data
}

export const createVariant = async (
  data: Omit<Variant, 'id' | 'createdAt' | 'values'>
): Promise<VariantResponse> => {
  const response = await api.post('/variants', data)
  return response.data
}

export const updateVariant = async (
  id: string,
  data: Partial<Omit<Variant, 'id' | 'createdAt' | 'values'>>
): Promise<VariantResponse> => {
  const response = await api.patch(`/variants/${id}`, data)
  return response.data
}

export const toggleVariantStatus = async (
  id: string,
  isActive: boolean
): Promise<{ success: boolean; message: string }> => {
  const response = await api.patch(`/variants/toggle-status/${id}`, { isActive })
  return response.data
}
export const getVariantsByCategory = async (
  categoryId: string
): Promise<{ success: boolean; message: string; data: Variant[] }> => {
  const response = await api.get(`/variants/category/${categoryId}`)
  return response.data
}
