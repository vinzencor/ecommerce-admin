import api from '@/lib/axios'

export interface Banner {
  id: string
  title: string
  type: string
  linkType: 'PRODUCT' | 'CATEGORY' | 'URL'
  linkValue: string
  startDate: string
  endDate: string
  isActive: boolean
  image?: string
  createdAt: string
  updatedAt: string
  productIds: string[]
  products?: { id: string }[]
}

export interface BannerListResponse {
  success: boolean
  message: string
  data: Banner[]
}

export interface BannerResponse {
  success: boolean
  message: string
  data: Banner
}

export interface CreateBannerData {
  title: string
  type: string
  linkType: 'PRODUCT' | 'CATEGORY' | 'URL'
  linkValue: string
  startDate: string
  endDate: string
  productIds: string[]
  isActive?: boolean
  image?: File | string | null
}

//GET ALL
export const getBanners = async (
  search?: string,
  isActive?: string | boolean,
  fromDate?: string,
  toDate?: string
): Promise<BannerListResponse> => {
  const params = new URLSearchParams()
  if (search) params.append('search', search)
  if (isActive !== undefined && isActive !== 'all') {
    params.append('isActive', isActive.toString())
  }
  if (fromDate) params.append('fromDate', fromDate)
  if (toDate) params.append('toDate', toDate)

  const response = await api.get(`/banners/all?${params.toString()}`)
  return response.data
}

// GET BY ID
export const getBannerById = async (id: string): Promise<BannerResponse> => {
  const response = await api.get(`/banners/${id}`)
  return response.data
}

const buildCreateBannerPayload = (
  data: CreateBannerData | FormData
): FormData | CreateBannerData => {
  if (data instanceof FormData) {
    return data
  }

  if (data.image instanceof File) {
    const formData = new FormData()
    formData.append('title', data.title)
    formData.append('type', data.type)
    formData.append('linkType', data.linkType)
    formData.append('linkValue', data.linkValue)
    formData.append('startDate', data.startDate)
    formData.append('endDate', data.endDate)
    formData.append('isActive', String(data.isActive ?? true))
    formData.append('productIds', JSON.stringify(data.productIds))
    formData.append('image', data.image)
    return formData
  }

  const payload = { ...data }
  delete payload.image
  return payload
}

//CREATE
export const createBanner = async (data: CreateBannerData | FormData): Promise<BannerResponse> => {
  const payload = buildCreateBannerPayload(data)

  if (payload instanceof FormData) {
    const response = await api.post('/banners/create', payload, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return response.data
  }

  const response = await api.post('/banners/create', payload)
  return response.data
}

// UPDATE
const isFile = (value: unknown): value is File => value instanceof File

export const updateBanner = async (
  id: string,
  data: Partial<CreateBannerData> | FormData
): Promise<BannerResponse> => {
  if (data instanceof FormData) {
    const response = await api.patch(`/banners/update/${id}`, data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return response.data
  }

  if (isFile(data.image)) {
    const formData = new FormData()
    if (data.title) formData.append('title', data.title)
    if (data.type) formData.append('type', data.type)
    if (data.linkType) formData.append('linkType', data.linkType)
    if (data.linkValue) formData.append('linkValue', data.linkValue)
    if (data.startDate) formData.append('startDate', data.startDate)
    if (data.endDate) formData.append('endDate', data.endDate)
    if (data.isActive !== undefined) {
      formData.append('isActive', String(data.isActive))
    }
    if (data.productIds) {
      formData.append('productIds', JSON.stringify(data.productIds))
    }
    formData.append('image', data.image)

    const response = await api.patch(`/banners/update/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return response.data
  }

  const payload: Partial<CreateBannerData> = {}
  if (data.title) payload.title = data.title
  if (data.type) payload.type = data.type
  if (data.linkType) payload.linkType = data.linkType
  if (data.linkValue) payload.linkValue = data.linkValue
  if (data.startDate) payload.startDate = data.startDate
  if (data.endDate) payload.endDate = data.endDate
  if (data.isActive !== undefined) payload.isActive = data.isActive
  if (data.productIds) payload.productIds = data.productIds
  if (isFile(data.image)) payload.image = data.image
  // For string URLs/null values, do not send image unless it's an upload field

  const response = await api.patch(`/banners/update/${id}`, payload)
  return response.data
}

// DELETE
export const deleteBanner = async (id: string): Promise<{ success: boolean; message: string }> => {
  const response = await api.delete(`/banners/${id}`)
  return response.data
}

// TOGGLE STATUS
export const toggleBannerStatus = async (
  id: string,
  isActive: boolean
): Promise<{ success: boolean; message: string }> => {
  const response = await api.patch(`/banners/toggle-status/${id}`, { isActive })
  return response.data
}
