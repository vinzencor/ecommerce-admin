// import api from '@/lib/axios'

export interface VendorProfile {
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

export interface ProfileResponse {
  success: boolean
  message: string
  data: VendorProfile
}

export const getProfile = async (): Promise<ProfileResponse> => {
  // Use dummy data since no real API exists for vendor profile
  return {
    success: true,
    message: 'Profile fetched successfully',
    data: {
      id: 'VEN-2026-042',
      storeName: 'Codeedex Tech Solutions',
      BusinessName: 'Codeedex Tech Solutions Pvt Ltd',
      email: 'vendor@codeedex.com',
      ownerName: 'Vikas Sharma',
      phone: '+91 98765 43210',
      category: 'Electronics & Gadgets',
      status: 'APPROVED',
      isActive: true,
      joinedAt: 'March 15, 2026',
      isFavorite: true,
      address: '12-B Tech Park, HSR Layout, Sector 6, Bangalore, KA - 560102',
      gstNumber: '29ABCDE1234F1Z5',
      bankName: 'HDFC Bank',
      bankAccountNumber: '50200012345678',
      bankIfsCode: 'HDFC0001234',
      businessLogo:
        'https://img.freepik.com/free-vector/bird-colorful-logo-gradient-designs_343694-2506.jpg',
      idProof: 'https://images.sampletemplates.com/wp-content/uploads/2016/06/ID-Proof-Format.jpg',
      gstCertificate:
        'https://images.sampletemplates.com/wp-content/uploads/2016/06/Gst-Certificate-Sample.jpg',
      panCard: 'https://images.sampletemplates.com/wp-content/uploads/2016/06/Pan-Card-Copy.jpg',
    },
  }
}

export const updateProfile = async (formData: FormData): Promise<ProfileResponse> => {
  // Mock profile update
  console.log('Mock Profile Update with FormData:', formData)

  // Return success response to mock the update
  return {
    success: true,
    message: 'Profile updated successfully (Mock)',
    data: {
      id: 'VEN-2026-042',
      storeName: String(formData.get('storeName')) || 'Updated Store Name',
      email: 'vendor@codeedex.com',
      status: 'APPROVED',
      isActive: true,
      joinedAt: 'March 15, 2026',
      isFavorite: true,
    } as VendorProfile,
  }
}
