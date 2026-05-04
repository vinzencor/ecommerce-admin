import { z } from 'zod'

export const vendorProfileSchema = z.object({
  storeName: z.string().min(3, 'Store name must be at least 3 characters'),
  category: z.string().min(2, 'Category is required'),
  ownerName: z.string().min(3, 'Owner name must be at least 3 characters'),
  phone: z.string().min(10, 'Invalid phone number'),
  alternativePhone: z.string().optional(),
  address: z.string().min(5, 'Address is too short'),
  gstNumber: z.string().min(15, 'Invalid GST number').max(15).optional().or(z.literal('')),
  bankName: z.string().min(2, 'Bank name is required'),
  bankAccountNumber: z.string().min(10, 'Account number must be at least 10 digits'),
  bankIfsCode: z.string().min(11, 'Invalid IFSC code format').max(11),

  // Files (optional if already existing)
  businessLogo: z.union([z.instanceof(File), z.string(), z.null()]).optional(),
  idProof: z.union([z.instanceof(File), z.string(), z.null()]).optional(),
  gstCertificate: z.union([z.instanceof(File), z.string(), z.null()]).optional(),
  tradeLicense: z.union([z.instanceof(File), z.string(), z.null()]).optional(),
  bankPassbook: z.union([z.instanceof(File), z.string(), z.null()]).optional(),
  panCard: z.union([z.instanceof(File), z.string(), z.null()]).optional(),
})

export type VendorProfileValues = z.infer<typeof vendorProfileSchema>
