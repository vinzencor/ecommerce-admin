import { z } from 'zod'

export const bannerSchema = z
  .object({
    title: z.string().min(1, 'Banner title is required'),
    type: z.string().min(1, 'Banner type is required'),
    linkType: z.enum(['PRODUCT', 'CATEGORY', 'URL']),
    linkValue: z.string().min(1, 'Link value is required'),
    startDate: z.string().min(1, 'Start date is required'),
    endDate: z.string().min(1, 'End date is required'),
    productIds: z.array(z.string()),
    isActive: z.boolean(),
    image: z.any().optional(),
  })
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

export type BannerFormValues = z.infer<typeof bannerSchema>
