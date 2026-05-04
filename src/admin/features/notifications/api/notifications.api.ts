import api from '@/lib/axios'

export interface Notification {
  id: string
  title: string
  message: string
  sentAt?: string
  audience: 'all' | 'selected'
  selectedUsers: string[]
  image?: string
  createdAt: string
}

export interface CreateNotificationDTO {
  title: string
  message: string
  sentAt?: string
  audience: 'all' | 'selected'
  selectedUsers: string[]
  image?: File | null
}

// GET
export const getNotifications = async (
  fromDate?: string,
  toDate?: string,
  search?: string,
  isActive?: string
): Promise<Notification[]> => {
  const res = await api.get('/notifications/admin', {
    params: {
      fromDate,
      toDate,
      search,
      isActive: isActive !== 'all' ? isActive : undefined,
    },
  })

  return res.data.data.notifications
}

// CREATE (with image)
export const createNotification = async (data: CreateNotificationDTO) => {
  const formData = new FormData()

  formData.append('title', data.title)
  formData.append('message', data.message)
  formData.append('sentAt', data.sentAt || '')
  formData.append('audience', data.audience)

  if (Array.isArray(data.selectedUsers)) {
    data.selectedUsers.forEach((userId: string) => {
      formData.append('selectedUsers', userId)
    })
  }

  if (data.image) {
    formData.append('image', data.image)
  }

  const res = await api.post('/notifications/admin', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })

  return res.data.data
}

// DELETE
export const deleteNotification = async (id: string) => {
  const res = await api.delete(`/notifications/admin/${id}`)
  return res.data
}
