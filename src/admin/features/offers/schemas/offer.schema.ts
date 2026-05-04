import { z } from 'zod'

export const offerSchema = z
  .object({
    title: z.string().min(1, 'Offer title is required'),
    description: z.string().min(1, 'Description is required'),
    discountType: z.enum(['PERCENTAGE', 'FLAT']),
    discountValue: z.number().min(0, 'Discount value must be at least 0'),
    startDate: z.string().min(1, 'Start date is required'),
    endDate: z.string().min(1, 'End date is required'),
    productIds: z.array(z.string()).min(1, 'At least one product must be selected'),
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

export type OfferFormValues = z.infer<typeof offerSchema>
