import { z } from 'zod'

export const vendorSettingsSchema = z.object({
  general: z.object({
    storeName: z.string().min(3, 'Store name must be at least 3 characters'),
    storeDescription: z.string().min(10, 'Description must be at least 10 characters'),
    contactEmail: z.string().email('Invalid email address'),
    contactPhone: z.string().min(10, 'Invalid phone number'),
    address: z.string().min(5, 'Address is too short'),
  }),
  account: z.object({
    email: z.string().email('Invalid email address'),
    currentPassword: z.string().optional(),
    newPassword: z.string().min(8, 'Password must be at least 8 characters').optional(),
    confirmPassword: z.string().optional(),
  }).refine((data) => {
    if (data.newPassword && data.newPassword !== data.confirmPassword) {
      return false
    }
    return true
  }, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  }),
  payout: z.object({
    accountName: z.string().min(3, 'Account name is required'),
    bankName: z.string().min(2, 'Bank name is required'),
    accountNumber: z.string().min(10, 'Account number must be at least 10 digits'),
    ifsc: z.string().regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, 'Invalid IFSC code format'),
  }),
})

export type VendorSettingsValues = z.infer<typeof vendorSettingsSchema>
