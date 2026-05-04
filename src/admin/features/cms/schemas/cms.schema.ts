import { z } from 'zod'

export const faqSchema = z.object({
  id: z.string().optional(),
  type: z.enum(['vendor', 'customer']),
  question: z.string().min(3, 'Question must be at least 3 characters'),
  answer: z.string().min(10, 'Answer must be at least 10 characters'),
  isActive: z.boolean(),
})

export type FAQ = z.infer<typeof faqSchema>
export type FAQFormValues = Omit<FAQ, 'id'>

export const pageSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(3, 'Title is required'),
  content: z.string().min(10, 'Content must be at least 10 characters'),
  slug: z.string().min(2, 'Slug is required'),
  isActive: z.boolean(),
})

export type Page = z.infer<typeof pageSchema>
export type PageFormValues = Omit<Page, 'id'>
