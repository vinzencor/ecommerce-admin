import api from '@/lib/axios'

export interface Category {
  id: string
  name: string
  description: string | null
  image: string
  level: string
  parentId: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
  parent?: Category | null
  children?: Category[]
}

export interface CategoryListResponse {
  success: boolean
  message: string
  data: {
    categories: Category[]
    pagination: {
      total: number
      page: number
      limit: number
    }
  }
}

export interface CategoryResponse {
  success: boolean
  message: string
  data: Category
}

export interface CategoryAllResponse {
  success: boolean
  message: string
  data: Category[]
}

// List categories by level with pagination and optional filters
export const getTitleCategories = async (
  page = 1,
  limit = 10,
  search = '',
  isActive?: boolean
): Promise<CategoryListResponse> => {
  const params = new URLSearchParams()
  params.set('page', String(page))
  params.set('limit', String(limit))
  if (search.trim()) params.set('search', search.trim())
  if (isActive !== undefined) params.set('isActive', String(isActive))

  const response = await api.get(`/category/get/level/TITLE?${params.toString()}`)
  return response.data
}

// List categories by level with pagination and optional filters (MAIN)
export const getMainCategories = async (
  page = 1,
  limit = 10,
  search = '',
  isActive?: boolean
): Promise<CategoryListResponse> => {
  const params = new URLSearchParams()
  params.set('page', String(page))
  params.set('limit', String(limit))
  if (search.trim()) params.set('search', search.trim())
  if (isActive !== undefined) params.set('isActive', String(isActive))

  const response = await api.get(`/category/get/level/MAIN?${params.toString()}`)
  return response.data
}

// List categories by level with pagination and optional filters (SUB)
export const getSubCategories = async (
  page = 1,
  limit = 10,
  search = '',
  isActive?: boolean
): Promise<CategoryListResponse> => {
  const params = new URLSearchParams()
  params.set('page', String(page))
  params.set('limit', String(limit))
  if (search.trim()) params.set('search', search.trim())
  if (isActive !== undefined) params.set('isActive', String(isActive))
  const response = await api.get(`/category/get/level/SUB?${params.toString()}`)
  return response.data
}

// Get single category by id
export const getCategoryById = async (id: string): Promise<CategoryResponse> => {
  const response = await api.get(`/category/get/${id}`)
  return response.data
}

// Create title category (multipart form)
export const createTitleCategory = async (formData: FormData): Promise<CategoryResponse> => {
  const response = await api.post('/category/create', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return response.data
}

// Update category
export const updateTitleCategory = async (
  id: string,
  formData: FormData
): Promise<CategoryResponse> => {
  const response = await api.put(`/category/update/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return response.data
}

// Toggle category active / inactive
export const toggleCategoryStatus = async (
  id: string
): Promise<{ success: boolean; message: string }> => {
  const response = await api.patch(`/category/toggle-status/${id}`)
  return response.data
}

// Get all categories by level (no pagination)
export const getAllCategories = async (level: string): Promise<CategoryAllResponse> => {
  const response = await api.get(`/category/get-all?level=${level}`)
  return response.data
}
