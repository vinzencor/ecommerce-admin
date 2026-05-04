import type { Vendor } from '../api/vendors.api'

/**
 * Maps raw backend vendor data to the Frontend Vendor interface.
 * This centralizes all the "Data Mapping Spaghetti" logic into one place.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const mapToVendor = (v: any): Vendor => {
  if (!v) return {} as Vendor

  // 1. Derive status
  let status: Vendor['status'] = 'PENDING'
  if (typeof v.isApproved === 'string' && v.isApproved) {
    status = (v.isApproved as string).toUpperCase() as Vendor['status']
  } else if (v.status) {
    status = v.status
  } else if (v.isApproved === true) {
    status = 'APPROVED'
  } else if (v.isApproved === false) {
    status = 'REJECTED'
  } else if (v.is_verified === true) {
    status = 'APPROVED'
  } else if (v.is_verified === false) {
    status = 'REJECTED'
  }

  // 2. Clean/Format fields
  return {
    ...v,
    id: v.id || v._id || '',
    email: v.email || '',
    storeName: v.BusinessName || v.storeName || v.shopName || '',
    shopName: v.BusinessName || v.shopName || v.storeName || '',
    status,
    isActive: v.is_active ?? v.isActive ?? (status === 'APPROVED' || status === 'active'),
    ownerName: v.name || v.ownerName || '',
    phone: Array.isArray(v.phone)
      ? v.phone.map((p: string) => p.replace(/\[|\]/g, '')).join(', ')
      : v.phone || '',
    alternativePhone: v.alternativePhone || v.alternate_phone || v.alternative_phone || '',
    address: v.BusinessAddress || v.address || '',
    category: v.category || '',
    joinedAt: v.joinedAt || v.createdAt || '',
    idProof: v.IdProof || v.idProof || v.id_proof || '',
    gstCertificate: v.gstCertificate || v.gst_certificate || '',
    gstNumber: v.GSTNumber || v.gst_number || '',
    tradeLicense: v.tradeLicense || v.trade_license || '',
    bankPassbook: v.bankPassbook || v.bank_passbook || '',
    bankName: v.bankname || v.bank_name || '',
    bankAccountNumber: v.bankaccountnumber || v.bank_account_number || '',
    bankIfsCode: v.bankifscode || v.bank_ifsc_code || '',
    panCard: v.pancard || v.pan_card || '',
    businessLogo: v.businessLogo || v.business_logo || v.BusinessLogo || '',
    rejectionReason: v.rejectionReason?.replace(/^"|"$/g, '') || '',
    isFavorite: v.isFavourite || v.favourite || v.isFavorite || v.is_favorite || false,
  }
}
