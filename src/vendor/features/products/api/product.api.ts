import api from '@/lib/axios'

export interface ProductImage {
  id: string
  productId: string
  imageUrl: string
  isPrimary: boolean
  createdAt: string
}

export interface VariantVideo {
  id: string
  variantId: string
  videoUrl: string
  isPrimary: boolean
  createdAt: string
}

export interface Product {
  id: string
  vendorId: string | null
  categoryId: string
  productName: string
  description: string
  brandId: string | null
  taxPercentage: number
  codAllowed: boolean
  codExtraCharge: number | null
  highlights: { label: string; value: string }[] | null
  searchKeywords: string[]
  returnAllowed: boolean
  returnDays: number
  lowStock: number | null
  totalStock: number
  addedByAdmin: boolean
  isFeatured: boolean
  isActive: boolean
  sku: string
  price: number
  costPrice: number
  discount: number
  stock: number
  images: { id: string; imageUrl: string; isPrimary: boolean }[]
  videoUrl: string | null
  createdAt: string
  updatedAt: string
  category?: {
    id: string
    name: string
    image: string
  }
  brand_rel?: {
    id: string
    brandName: string
    image: string
  }
  variants?: {
    id: string
    productId: string
    sku: string
    price: number
    costPrice: number
    discount: number
    stock: number
    isPrimary: boolean
    expiryDate?: string
    manufactureDate?: string
    discountedPrice: number
    finalPrice: number
    originalPrice: number
    variantDiscountAmount: number
    offerDiscountAmount: number
    totalDiscountAmount: number
    priceAfterDiscount: number
    taxAmount: number
    finalPriceWithCOD: number
    videos: VariantVideo[]
    images: {
      id: string
      imageUrl: string
      isPrimary: boolean
    }[]
    selections: {
      id: string
      variantNameId: string
      variantValueId: string
      variantName: {
        id: string
        name: string
        displayLabel: string
      }
      variantValue: {
        id: string
        value: string
        colorCode?: string | null
      }
    }[]
  }[]
}

export interface ProductListResponse {
  success: boolean
  message: string
  data: {
    products: Product[]
    pagination: {
      total: number
      page: number
      limit: number
    }
  }
}

export interface ProductResponse {
  success: boolean
  message: string
  data: Product
}

export interface ProductStats {
  totalProducts: number
  activeProducts: number
  inactiveProducts: number
  totalStock: number
}

export interface ProductStatsResponse {
  success: boolean
  message: string
  data: ProductStats
}

export const getProducts = async (
  page = 1,
  limit = 10,
  search = '',
  categoryId = '',
  isActive?: boolean
): Promise<ProductListResponse> => {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    search,
    categoryId,
  })

  if (isActive !== undefined) {
    params.append('isActive', String(isActive))
  }

  const response = await api.get(`/vendor/products/get-all?${params.toString()}`)
  return response.data
}

export const getProductById = async (id: string): Promise<ProductResponse> => {
  const response = await api.get(`/vendor/products/get/${id}`)
  return response.data
}

export const createProduct = async (formData: FormData): Promise<ProductResponse> => {
  const response = await api.post('/vendor/products/create', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return response.data
}

export const updateProduct = async (id: string, formData: FormData): Promise<ProductResponse> => {
  const response = await api.patch(`/vendor/products/update/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return response.data
}

export const deleteProduct = async (id: string): Promise<{ success: boolean; message: string }> => {
  const response = await api.delete(`/vendor/products/delete/${id}`)
  return response.data
}

export const toggleProductStatus = async (
  id: string,
  isActive: boolean
): Promise<{ success: boolean; message: string }> => {
  const response = await api.patch(`/vendor/products/toggle-status/${id}`, { isActive })
  return response.data
}

export const getProductStats = async (): Promise<ProductStatsResponse> => {
  const response = await api.get('/vendor/products/get-stats')
  return response.data
}
