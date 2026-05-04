import { z } from 'zod'

export const testimonialSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  avatar: z.any().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  rating: z.string().min(1, 'Please select a rating'),
  status: z.enum(['active', 'inactive']),
})

export type TestimonialFormValues = z.infer<typeof testimonialSchema>
