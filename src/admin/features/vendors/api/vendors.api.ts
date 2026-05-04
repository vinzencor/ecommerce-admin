import api from '@/lib/axios'
import { mapToVendor } from '../utils/vendor.mapper'

export interface Vendor {
  id: string
  name?: string
  storeName: string
  email: string
  category?: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'active' | 'pending' | 'suspended'
  isActive: boolean
  totalProducts?: number
  joinedAt: string
  isFavorite: boolean
  BusinessName?: string
  ownerName?: string
  phone?: string
  alternativePhone?: string
  address?: string
  website?: string
  shopName?: string
  idProof?: string
  gstCertificate?: string
  gstNumber?: string
  tradeLicense?: string
  bankPassbook?: string
  bankName?: string
  bankAccountNumber?: string
  bankIfsCode?: string
  panCard?: string
  businessLogo?: string
  rejectionReason?: string
  stats?: {
    totalSales: string
    totalProducts: number
    avgRating: number
    totalCommission: string
  }
}

export interface VendorStats {
  totalVendors: number
  approvedVendors: number
  rejectedVendors: number
  pendingVendors: number
}

export interface VendorResponse {
  success: boolean
  data?: Vendor | Vendor[]
  vendors?: Vendor[]
  vendor?: Vendor
  message?: string
}

export interface VendorFilters {
  search?: string
  isApproved?: string
  isActive?: boolean
  isFavourite?: boolean
  startDate?: string
  endDate?: string
  page?: number
  limit?: number
}

export interface VendorListResponse {
  success: boolean
  message: string
  data: {
    vendors: Vendor[]
    pagination: {
      total: number
      page: number
      limit: number
    }
  }
}

export const getVendors = async (filters?: VendorFilters): Promise<VendorListResponse> => {
  try {
    const res = await api.get('/admin/vendors', { params: filters })
    // Ensure we handle the response mapping for vendors
    if (res.data.data.vendors) {
      res.data.data.vendors = res.data.data.vendors.map(mapToVendor)
    }
    return res.data
  } catch (error) {
    console.error('Failed to get vendors:', error)
    return {
      success: false,
      message: 'Failed to fetch vendors',
      data: { vendors: [], pagination: { total: 0, page: 1, limit: 10 } },
    }
  }
}

export const getVendorById = async (id: string): Promise<Vendor> => {
  try {
    const res = await api.get(`/admin/vendors/${id}`)
    // Exact response structure: res.data.data
    return mapToVendor(res.data.data)
  } catch (error) {
    console.error(`Failed to get vendor ${id}:`, error)
    throw error
  }
}

export const updateVendorStatus = async (
  id: string,
  status: string,
  rejectionReason?: string
): Promise<VendorResponse> => {
  const res = await api.patch(`/admin/vendors/update/${id}`, {
    isApproved: status,
    rejectionReason: rejectionReason,
  })
  return res.data
}

export const updateVendorAccountStatus = async (
  id: string,
  isActive: boolean
): Promise<VendorResponse> => {
  // Hits /admin/vendors/:id as requested for activation/deactivation
  const res = await api.patch(`/admin/vendors/${id}`, { is_active: isActive })
  return res.data
}

export const toggleVendorFavorite = async (id: string): Promise<VendorResponse> => {
  const res = await api.patch(`/admin/vendors/${id}/favourite`)
  return res.data
}

export const updateVendorProfile = async (id: string, data: FormData) => {
  const res = await api.patch(`/admin/vendors/update/${id}`, data)

  return res.data
}

export const getVendorStats = async (): Promise<VendorStats> => {
  const res = await api.get('/admin/vendors/stats')
  return res.data.data
}

export interface RegisterVendorPayload {
  name: string
  email: string
  phone: string
  password: string
}

export const registerVendor = async (
  payload: RegisterVendorPayload
): Promise<{ success: boolean; message: string; data?: { id: string } }> => {
  const res = await api.post('/vendor/register', payload)
  return res.data
}

export const createVendorAdmin = async (formData: FormData): Promise<VendorResponse> => {
  const res = await api.post('/admin/vendors/create', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return res.data
}
