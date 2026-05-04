import { z } from 'zod'

export const dealSchema = z.object({
  productId: z.string().min(1, 'Product is required'),
  date: z.string().min(1, 'Date is required'),
  startTime: z.string().min(1, 'Start time is required'),
  endTime: z.string().min(1, 'End time is required'),
  discountValue: z.number().min(0, 'Discount must be positive'),
  discountType: z.enum(['PERCENTAGE', 'FLAT']),
  isActive: z.boolean(),
})

export type DealFormValues = z.infer<typeof dealSchema>
