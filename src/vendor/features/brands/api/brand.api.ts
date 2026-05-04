import api from '@/lib/axios'

export interface Brand {
  id: string
  brandName: string
  category: string
  categoryId: string
  image: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface BrandListResponse {
  success: boolean
  message: string
  data: {
    brands: Brand[]
    pagination: {
      total: number
      page: number
      limit: number
    }
  }
}

export interface BrandAllResponse {
  success: boolean
  message: string
  data: Brand[]
}

export interface BrandQueryParams {
  search?: string
  page?: number
  limit?: number
  isActive?: boolean | string
  status?: string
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

export const getBrands = async (params?: BrandQueryParams): Promise<BrandListResponse> => {
  const queryParams: Record<string, string> = {}
  if (params?.search) queryParams.search = params.search
  if (params?.page) queryParams.page = String(params.page)
  if (params?.limit) queryParams.limit = String(params.limit)

  const status =
    params?.status ||
    (params?.isActive !== undefined ? (params.isActive ? 'active' : 'inactive') : 'all')
  if (status === 'active') queryParams.isActive = 'true'
  if (status === 'inactive') queryParams.isActive = 'false'

  const response = await api.get('/vendor/brands/all', { params: queryParams })
  const res = response.data

  let brandsArray: RawBrand[] = []
  let total = 0
  let page = 1
  let limit = 10

  if (res && res.success && res.data) {
    const data = res.data
    brandsArray = Array.isArray(data.brands) ? data.brands : []
    total = data.total || brandsArray.length
    page = data.page || 1
    limit = data.limit || 10
  }

  const normalizedBrands = brandsArray.map((brand: RawBrand) => {
    const categoryName =
      typeof brand.category === 'object' && brand.category !== null
        ? (brand.category as RawCategoryData).name ||
          (brand.category as RawCategoryData).title ||
          ''
        : typeof brand.category === 'string'
          ? brand.category
          : ''

    const categoryId =
      typeof brand.category === 'object' && brand.category !== null
        ? String(
            (brand.category as RawCategoryData).id || (brand.category as RawCategoryData)._id || ''
          )
        : String(brand.categoryId || (typeof brand.category === 'string' ? brand.category : ''))

    return {
      id: String(brand.id || brand._id || ''),
      brandName:
        brand.brandName && typeof brand.brandName === 'object'
          ? (brand.brandName as RawBrandName).name || (brand.brandName as RawBrandName).title || ''
          : typeof brand.brandName === 'string'
            ? brand.brandName
            : typeof brand.name === 'string'
              ? brand.name
              : '',
      categoryId,
      category: categoryName,
      image: brand.image || '',
      isActive:
        brand.isActive !== undefined
          ? typeof brand.isActive === 'boolean'
            ? brand.isActive
            : brand.isActive === 'true'
          : brand.status === 'active',
      createdAt: brand.createdAt || brand.joinedAt || '',
      updatedAt: brand.updatedAt || '',
    }
  })

  return {
    success: true,
    message: res.message || 'Brands fetched successfully',
    data: {
      brands: normalizedBrands,
      pagination: {
        total,
        page,
        limit,
      },
    },
  }
}

export const getBrandsByCategory = async (categoryId: string): Promise<BrandAllResponse> => {
  const response = await api.get(`/vendor/brands/category/${categoryId}`)
  const res = response.data

  let brandsArray: RawBrand[] = []

  if (res && res.success && Array.isArray(res.data)) {
    brandsArray = res.data
  }

  const normalizedBrands = brandsArray.map((brand: RawBrand) => {
    const categoryName =
      typeof brand.category === 'object' && brand.category !== null
        ? (brand.category as RawCategoryData).name ||
          (brand.category as RawCategoryData).title ||
          ''
        : typeof brand.category === 'string'
          ? brand.category
          : ''

    const brandCategoryId =
      typeof brand.category === 'object' && brand.category !== null
        ? String(
            (brand.category as RawCategoryData).id || (brand.category as RawCategoryData)._id || ''
          )
        : String(brand.categoryId || (typeof brand.category === 'string' ? brand.category : ''))

    return {
      id: String(brand.id || brand._id || ''),
      brandName:
        brand.brandName && typeof brand.brandName === 'object'
          ? (brand.brandName as RawBrandName).name || (brand.brandName as RawBrandName).title || ''
          : typeof brand.brandName === 'string'
            ? brand.brandName
            : typeof brand.name === 'string'
              ? brand.name
              : '',
      categoryId: brandCategoryId,
      category: categoryName,
      image: brand.image || '',
      isActive:
        brand.isActive !== undefined
          ? typeof brand.isActive === 'boolean'
            ? brand.isActive
            : brand.isActive === 'true'
          : brand.status === 'active',
      createdAt: brand.createdAt || brand.joinedAt || '',
      updatedAt: brand.updatedAt || '',
    }
  })

  return {
    success: true,
    message: res.message || 'Brands fetched successfully',
    data: normalizedBrands,
  }
}
