import { z } from 'zod'

export const productSchema = z.object({
  productName: z.string().min(1, 'Product name is required'),
  brandId: z.string().min(1, 'Brand is required'),
  categoryId: z.string().min(1, 'Category is required'),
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
        isPrimary: z.boolean().optional(),
        expiryDate: z.string().optional(),
        manufactureDate: z.string().optional(),
        selections: z.array(
          z.object({
            variantNameId: z.string().min(1, 'Variant name ID is required'),
            value: z.string().min(1, 'Value is required'),
          })
        ),
        images: z.array(z.any()).optional(),
        video: z.any().optional(),
      })
    )
    .min(1, 'At least one variant is required'),
})

export type ProductFormValues = z.infer<typeof productSchema>
