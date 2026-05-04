import api from '@/lib/axios'
import type { Brand, BrandFormValues } from '../schemas/brand.schema'

export interface Category {
  id: string
  name: string
  level?: string
}

interface RawBrandName {
  name?: string
  title?: string
}

interface RawCategoryData {
  id?: string | RawCategoryData
  _id?: string
  name?: string
  title?: string
  level?: string
}

interface RawBrand {
  id?: string
  _id?: string
  brandName?: string | RawBrandName | null
  name?: string | RawBrandName | null
  category?: string | RawCategoryData | null
  categoryId?: string
  isActive?: boolean | string
  status?: string
  createdAt?: string
  joinedAt?: string
  updatedAt?: string
  image?: string
}

export async function getBrands(params?: { search?: string; status?: string }): Promise<Brand[]> {
  const queryParams: Record<string, string> = {}
  if (params?.search) queryParams.search = params.search
  if (params?.status === 'active') queryParams.isActive = 'true'
  if (params?.status === 'inactive') queryParams.isActive = 'false'

  const response = await api.get('/brands/all', { params: queryParams })
  const res = response.data

  let brandsArray: RawBrand[] = []

  // Robustly extract brands array from various possible response formats
  if (Array.isArray(res)) {
    brandsArray = res
  } else if (res && typeof res === 'object') {
    const data = (res as Record<string, unknown>).data || res
    const obj = data as Record<string, unknown>
    if (Array.isArray(obj.brands)) brandsArray = obj.brands as RawBrand[]
    else if (Array.isArray(obj.items)) brandsArray = obj.items as RawBrand[]
    else if (Array.isArray(obj.data)) brandsArray = obj.data as RawBrand[]
    else if (Array.isArray(obj)) brandsArray = obj as RawBrand[]
  }

  // Normalize data (ensure brandName and category are strings, map isActive to status)
  return brandsArray.map((brand: RawBrand) => ({
    ...brand,
    id: String(brand.id || brand._id || ''),
    brandName:
      brand?.brandName && typeof brand.brandName === 'object'
        ? (brand.brandName as RawBrandName).name || (brand.brandName as RawBrandName).title || ''
        : brand?.name && typeof brand.name === 'object'
          ? (brand.name as RawBrandName).name || (brand.name as RawBrandName).title || ''
          : String(brand?.brandName || brand?.name || ''),
    categoryId:
      brand?.category && typeof brand.category === 'object'
        ? String(
            (brand.category as RawCategoryData).id ||
              (brand.category as RawCategoryData)._id ||
              brand.category
          )
        : String(brand?.category || brand?.categoryId || ''),
    category:
      brand?.category && typeof brand.category === 'object'
        ? (brand.category as RawCategoryData).name ||
          (brand.category as RawCategoryData).title ||
          ''
        : String(brand?.category || ''),
    image: brand.image || '',
    isActive: brand.isActive !== undefined ? !!brand.isActive : brand.status === 'active',
    createdAt: brand.createdAt || brand.joinedAt || '',
    updatedAt: brand.updatedAt || '',
  }))
}

export async function getBrandById(id: string): Promise<Brand | null> {
  const response = await api.get(`/brands/${id}`)
  const brand = (response.data?.data || response.data) as RawBrand
  if (!brand) return null

  // Normalize
  return {
    ...brand,
    id: String(brand.id || brand._id || id),
    brandName:
      brand?.brandName && typeof brand.brandName === 'object'
        ? (brand.brandName as RawBrandName).name || (brand.brandName as RawBrandName).title || ''
        : brand?.name && typeof brand.name === 'object'
          ? (brand.name as RawBrandName).name || (brand.name as RawBrandName).title || ''
          : String(brand?.brandName || brand?.name || ''),
    categoryId:
      brand?.category && typeof brand.category === 'object'
        ? String(
            (brand.category as RawCategoryData).id ||
              (brand.category as RawCategoryData)._id ||
              brand.category
          )
        : String(brand?.category || brand?.categoryId || ''),
    category:
      brand?.category && typeof brand.category === 'object'
        ? (brand.category as RawCategoryData).name ||
          (brand.category as RawCategoryData).title ||
          ''
        : String(brand?.category || ''),
    image: brand.image || '',
    isActive: brand.isActive !== undefined ? !!brand.isActive : brand.status === 'active',
    createdAt: brand.createdAt || brand.joinedAt || '',
    updatedAt: brand.updatedAt || '',
  }
}

export async function createBrand(data: BrandFormValues): Promise<Brand> {
  const formData = new FormData()
  formData.append('brandName', data.brandName)
  formData.append('categoryId', data.categoryId)
  formData.append('isActive', String(data.isActive))
  if (data.image instanceof File) {
    formData.append('image', data.image)
  }

  const response = await api.post('/brands/create', formData)
  return response.data?.data || response.data
}

export async function updateBrand(id: string, data: Partial<BrandFormValues>): Promise<Brand> {
  const formData = new FormData()
  if (data.brandName) formData.append('brandName', data.brandName)
  if (data.categoryId) formData.append('categoryId', data.categoryId)
  if (data.isActive !== undefined) formData.append('isActive', String(data.isActive))
  if (data.image instanceof File) {
    formData.append('image', data.image)
  }

  const response = await api.patch(`/brands/update/${id}`, formData)
  return response.data?.data || response.data
}

export async function deleteBrand(id: string): Promise<void> {
  await api.delete(`/brands/${id}`)
}

export async function updateBrandStatus(id: string, isActive: boolean): Promise<Brand> {
  const response = await api.patch(`/brands/toggle-status/${id}`, { isActive })
  return response.data?.data || response.data
}

export async function getCategories(): Promise<Category[]> {
  const response = await api.get('/category/get-all', {
    params: { level: 'TITLE' },
  })

  const res = response.data
  const categories = res.data || res || []

  if (Array.isArray(categories)) {
    return (categories as RawCategoryData[]).map((cat) => ({
      id: String(cat.id || cat._id || ''),
      name: String(cat.name || cat.title || ''),
      level: cat.level,
    }))
  }
  return []
}

export async function getBrandsByCategory(categoryId: string): Promise<Brand[]> {
  const response = await api.get(`/brands/category/${categoryId}`)
  const res = response.data

  let brandsArray: RawBrand[] = []

  // Robustly extract brands array from various possible response formats
  if (Array.isArray(res)) {
    brandsArray = res
  } else if (res && typeof res === 'object') {
    const data = (res as Record<string, unknown>).data || res
    if (Array.isArray(data)) brandsArray = data as RawBrand[]
    else if (typeof data === 'object' && data !== null) {
      const obj = data as Record<string, unknown>
      if (Array.isArray(obj.brands)) brandsArray = obj.brands as RawBrand[]
      else if (Array.isArray(obj.items)) brandsArray = obj.items as RawBrand[]
      else if (Array.isArray(obj.data)) brandsArray = obj.data as RawBrand[]
    }
  }

  // Normalize data
  return brandsArray.map((brand: RawBrand) => ({
    ...brand,
    id: String(brand.id || brand._id || ''),
    brandName:
      brand?.brandName && typeof brand.brandName === 'object'
        ? (brand.brandName as RawBrandName).name || (brand.brandName as RawBrandName).title || ''
        : brand?.name && typeof brand.name === 'object'
          ? (brand.name as RawBrandName).name || (brand.name as RawBrandName).title || ''
          : String(brand?.brandName || brand?.name || ''),
    categoryId:
      brand?.category && typeof brand.category === 'object'
        ? String(
            (brand.category as RawCategoryData).id ||
              (brand.category as RawCategoryData)._id ||
              brand.category
          )
        : String(brand?.category || brand?.categoryId || ''),
    category:
      brand?.category && typeof brand.category === 'object'
        ? (brand.category as RawCategoryData).name ||
          (brand.category as RawCategoryData).title ||
          ''
        : String(brand?.category || ''),
    image: brand.image || '',
    isActive: brand.isActive !== undefined ? !!brand.isActive : brand.status === 'active',
    createdAt: brand.createdAt || brand.joinedAt || '',
    updatedAt: brand.updatedAt || '',
  }))
}

export const brandApi = {
  getBrands,
  getBrandsByCategory,
  getBrandById,
  createBrand,
  updateBrand,
  deleteBrand,
  updateBrandStatus,
  getCategories,
}
