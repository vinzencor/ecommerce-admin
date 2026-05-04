import { z } from 'zod'

export const productSchema = z.object({
  productName: z.string().min(1, 'Product name is required'),
  brandId: z.string().uuid('Invalid Brand ID').optional().or(z.literal('')).nullable(),
  categoryId: z.string().uuid('Invalid Category ID'),
  description: z.string().min(1, 'Description is required'),
  taxPercentage: z.number().min(0).max(100),
  highlights: z
    .array(
      z.object({
        label: z.string().min(1, 'Label is required'),
        value: z.string().min(1, 'Value is required'),
      })
    )
    .min(1, 'At least one highlight is required'),
  codAllowed: z.boolean(),
  codExtraCharge: z.number().min(0).optional(),
  returnAllowed: z.boolean(),
  returnDays: z.number().min(0),
  addedByAdmin: z.boolean(),
  keywords: z.string().optional(),
  variants: z
    .array(
      z.object({
        sku: z.string().min(1, 'SKU is required'),
        price: z.number().min(0),
        costPrice: z.number().min(0),
        discount: z.number().min(0).max(100).optional(),
        stock: z.number().int().min(0),
        isPrimary: z.boolean(),
        selections: z.array(
          z.object({
            variantNameId: z.string().uuid('Invalid Variant Name ID'),
            value: z.string().min(1),
          })
        ),
        images: z.array(z.any()).optional(),
        video: z.any().optional(),
        manufactureDate: z.string().optional().nullable(),
        expiryDate: z.string().optional().nullable(),
      })
    )
    .min(1, 'At least one variant is required'),
})

export type ProductFormValues = z.infer<typeof productSchema>
