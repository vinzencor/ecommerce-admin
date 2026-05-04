import { z } from 'zod'

export const notificationSchema = z
  .object({
    title: z.string().min(3, 'Title must be at least 3 characters').max(100, 'Title is too long'),
    message: z
      .string()
      .min(10, 'Message must be at least 10 characters')
      .max(1000, 'Message is too long'),
    sentAt: z.string().optional().or(z.literal('')),
    image: z.instanceof(File).optional().nullable(),
    audience: z.enum(['all', 'selected']),
    selectedUsers: z.array(z.string()),
  })
  .refine(
    (data) => {
      if (data.audience === 'selected' && data.selectedUsers.length === 0) {
        return false
      }
      return true
    },
    {
      message: 'Please select at least one user',
      path: ['selectedUsers'],
    }
  )

export type NotificationFormValues = z.infer<typeof notificationSchema>
