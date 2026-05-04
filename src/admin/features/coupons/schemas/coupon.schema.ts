import { z } from 'zod'

export const couponSchema = z
  .object({
    code: z
      .string()
      .min(3, 'Coupon code must be at least 3 characters')
      .regex(/^[A-Z0-9]+$/, 'Coupon code must be uppercase alphanumeric'),
    discountType: z.enum(['PERCENTAGE', 'FLAT']),
    discountValue: z.number().min(0, 'Discount value must be at least 0'),
    minOrderAmount: z.number().min(0, 'Minimum order amount must be at least 0').nullable(),
    maxDiscountAmount: z.number().min(0, 'Maximum discount amount must be at least 0').nullable(),
    startDate: z.string().min(1, 'Start date is required'),
    endDate: z.string().min(1, 'End date is required'),
    usageLimit: z.number().min(1, 'Usage limit must be at least 1').nullable(),
    isActive: z.boolean(),
  })
  .refine(
    (data) => {
      if (data.discountType === 'PERCENTAGE' && data.discountValue > 100) {
        return false
      }
      return true
    },
    {
      message: 'Percentage discount cannot exceed 100%',
      path: ['discountValue'],
    }
  )
  .refine(
    (data) => {
      const start = new Date(data.startDate)
      const end = new Date(data.endDate)
      return end > start
    },
    {
      message: 'End date must be after start date',
      path: ['endDate'],
    }
  )

export type CouponFormValues = z.infer<typeof couponSchema>
