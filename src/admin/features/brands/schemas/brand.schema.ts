import { z } from 'zod'

export const brandSchema = z.object({
  brandName: z.string().min(2, 'Brand name must be at least 2 characters'),
  categoryId: z.string().min(1, 'Category is required'),
  image: z.any().refine((val) => val !== null && val !== '', 'Brand logo is required'),
  isActive: z.boolean().default(true),
})

export type BrandFormValues = z.infer<typeof brandSchema>

export interface Brand extends BrandFormValues {
  id: string
  category: string
  isActive: boolean
  createdAt: string
  updatedAt?: string
}
