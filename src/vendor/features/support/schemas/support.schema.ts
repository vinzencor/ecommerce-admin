import { z } from 'zod'

export const ticketSchema = z.object({
  subject: z
    .string()
    .min(5, 'Subject must be at least 5 characters')
    .max(100, 'Subject is too long'),
  category: z.enum(['Orders', 'Products', 'Payments', 'Account', 'Technical', 'General'], {
    message: 'Please select a valid category',
  }),
  priority: z.enum(['Low', 'Medium', 'High', 'Urgent'], {
    message: 'Please select a priority level',
  }),
  description: z.string().min(20, 'Description must be at least 20 characters'),
})

export type TicketFormValues = z.infer<typeof ticketSchema>
