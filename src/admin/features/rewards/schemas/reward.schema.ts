import * as z from 'zod'

export const rewardSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  type: z.enum(['Coupon', 'Wallet', 'Product', 'None']),
  value: z.string().min(1, 'Value is required'),
  probability: z.number().min(0).max(100),
  isActive: z.boolean(),
})

export type RewardFormValues = z.infer<typeof rewardSchema>
