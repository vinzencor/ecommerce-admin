import { z } from 'zod'

const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB
const ACCEPTED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'application/pdf']

const fileSchema = z
  .any()
  .refine((f) => !f || f instanceof File, 'Must be a file')
  .refine((f) => !f || f.size <= MAX_FILE_SIZE, 'Max file size is 5MB')
  .refine((f) => !f || ACCEPTED_TYPES.includes(f.type), 'Only JPG, PNG, WEBP, or PDF allowed')
  .optional()

export const vendorSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone must be at least 10 digits'),
  BusinessName: z.string().min(2, 'Business name is required'),
  BusinessAddress: z.string().min(5, 'Business address is required'),
  GSTNumber: z.string().min(5, 'GST number is required'),
  alternativePhone: z.string().optional(),
  BusinessLogo: fileSchema,
  IdProof: fileSchema,
  pancard: fileSchema,
  bankname: z.string().min(2, 'Bank name is required'),
  bankaccountnumber: z.string().min(6, 'Account number is required'),
  bankifscode: z.string().min(4, 'IFSC code is required'),
})

export type VendorFormValues = z.infer<typeof vendorSchema>
