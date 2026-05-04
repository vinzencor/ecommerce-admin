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
  categoryId?: string
  categoryIds?: string[]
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

export interface VariantByCategoryResponse {
  success: boolean
  message: string
  data: Variant[]
}

export const getVariantsByCategory = async (
  categoryId: string
): Promise<VariantByCategoryResponse> => {
  const response = await api.get(`/vendor/variants/category/${categoryId}`)
  const res = response.data
  return {
    success: true,
    message: res.message || 'Variants fetched successfully',
    data: res.data || (Array.isArray(res) ? res : []),
  }
}

export interface VariantQueryParams {
  search?: string
  page?: number
  limit?: number
  isActive?: boolean | string
}

export const getVariants = async (params?: VariantQueryParams): Promise<VariantListResponse> => {
  const response = await api.get('/vendor/variants', { params })
  return response.data
}
