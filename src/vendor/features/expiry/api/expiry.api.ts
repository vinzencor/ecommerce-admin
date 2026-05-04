import api from '@/lib/axios'
import { getExpiryStatus, type ExpiryStatus } from '../utils/expiry.utils'
export interface BackendVariant {
  id: string
  productId: string
  sku: string
  expiryDate: string | null
  stock: number
  price: number
  status?: string
  images?: {
    id: string
    imageUrl: string
    isPrimary: boolean
  }[]
}

export interface BackendProduct {
  id: string
  productName: string
  totalStock: number
  category?: {
    name: string
  }
  variants: BackendVariant[]
}

export interface ProductExpiryResponse {
  success: boolean
  message: string
  data: BackendProduct[]
}

// Flattened structure for the UI list
export interface ExpiryListItem {
  id: string
  productId: string
  productName: string
  productImage: string | null
  categoryName: string | null
  sku: string
  expiryDate: string
  stock: number
  status: ExpiryStatus
}

export const getProductExpiry = async (
  search = '',
  status = 'all',
  fromDate?: string,
  toDate?: string
): Promise<{ success: boolean; data: ExpiryListItem[] }> => {
  const params = new URLSearchParams()
  if (search) params.append('search', search)
  if (fromDate) params.append('fromDate', fromDate)
  if (toDate) params.append('toDate', toDate)

  const response = await api.get(`/vendor/products/get-expiring-soon?${params.toString()}`)
  const rawData: BackendProduct[] = response.data.data

  const flattened: ExpiryListItem[] = []

  rawData.forEach((product) => {
    product.variants.forEach((variant) => {
      if (!variant.expiryDate) return

      const itemStatus = getExpiryStatus(variant.expiryDate)

      // Filter by status locally if status !== 'all'
      if (status !== 'all' && itemStatus !== status) return

      // Local search filtering as a fallback/enhancement
      if (search) {
        const s = search.toLowerCase()
        const matchesName = product.productName.toLowerCase().includes(s)
        const matchesSku = variant.sku.toLowerCase().includes(s)
        if (!matchesName && !matchesSku) return
      }

      // Local date range filtering as a fallback/enhancement
      if (fromDate || toDate) {
        const itemDate = new Date(variant.expiryDate)
        if (fromDate) {
          const from = new Date(fromDate)
          from.setHours(0, 0, 0, 0)
          if (itemDate < from) return
        }
        if (toDate) {
          const to = new Date(toDate)
          to.setHours(23, 59, 59, 999)
          if (itemDate > to) return
        }
      }

      const primaryImage =
        variant.images?.find((img) => img.isPrimary)?.imageUrl ||
        variant.images?.[0]?.imageUrl ||
        null

      flattened.push({
        id: variant.id,
        productId: product.id,
        productName: product.productName,
        productImage: primaryImage,
        categoryName: product.category?.name || 'Uncategorized',
        sku: variant.sku,
        expiryDate: variant.expiryDate,
        stock: variant.stock,
        status: itemStatus,
      })
    })
  })

  return {
    success: true,
    data: flattened,
  }
}
