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

export interface CategoryQueryParams {
  page?: number
  limit?: number
  search?: string
  isActive?: boolean | string
  status?: string
}

export interface RawCategory {
  id?: string
  _id?: string
  name?: string
  title?: string
  level?: string
  parentId?: string
  isActive?: boolean | string
  status?: string
  createdAt?: string
  joinedAt?: string
  updatedAt?: string
  image?: string
  parent?: RawCategory | string | null
}

export const getCategoriesByLevel = async (
  level: 'TITLE' | 'MAIN' | 'SUB',
  params?: CategoryQueryParams
): Promise<CategoryListResponse> => {
  const queryParams: Record<string, string> = {}
  if (params?.page) queryParams.page = String(params.page)
  if (params?.limit) queryParams.limit = String(params.limit)
  if (params?.search) queryParams.search = params.search

  const status =
    params?.status ||
    (params?.isActive !== undefined ? (params.isActive ? 'active' : 'inactive') : 'all')
  if (status === 'active') queryParams.isActive = 'true'
  if (status === 'inactive') queryParams.isActive = 'false'

  const response = await api.get(`/vendor/categories/get/level/${level}`, { params: queryParams })
  const res = response.data

  let categoriesArray: RawCategory[] = []
  let total = 0
  let page = 1
  let limit = 10

  if (res && res.success && res.data) {
    const data = res.data
    categoriesArray = Array.isArray(data.categories) ? data.categories : []
    total = data.total || categoriesArray.length
    page = data.page || 1
    limit = data.limit || 10
  }

  const normalizedCategories = categoriesArray.map((category: RawCategory) => {
    const parentName =
      typeof category.parent === 'object' && category.parent !== null
        ? (category.parent as RawCategory).name || (category.parent as RawCategory).title || ''
        : typeof category.parent === 'string'
          ? category.parent
          : ''

    return {
      id: String(category.id || category._id || ''),
      name: category.name || category.title || '',
      description: null,
      image: category.image || '',
      level: category.level || level,
      parentId:
        category.parentId ||
        (typeof category.parent === 'object' && category.parent
          ? (category.parent as RawCategory).id || (category.parent as RawCategory)._id
          : null) ||
        null,
      isActive:
        category.isActive !== undefined
          ? typeof category.isActive === 'boolean'
            ? category.isActive
            : category.isActive === 'true'
          : category.status === 'active',
      createdAt: category.createdAt || category.joinedAt || '',
      updatedAt: category.updatedAt || '',
      parent: category.parent ? ({ name: parentName } as Category) : null,
    }
  })

  return {
    success: true,
    message: res.message || 'Categories fetched successfully',
    data: {
      categories: normalizedCategories,
      pagination: {
        total,
        page,
        limit,
      },
    },
  }
}

export interface CategoryAllResponse {
  success: boolean
  message: string
  data: Category[]
}

export const getAllCategories = async (level: string): Promise<CategoryAllResponse> => {
  const response = await api.get(`/vendor/categories/get-all?level=${level}`)
  return response.data
}
