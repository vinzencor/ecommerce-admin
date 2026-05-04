import { useCallback, useEffect, useState } from 'react'
import {
  getNotifications,
  createNotification,
  deleteNotification,
  type Notification,
  type CreateNotificationDTO,
} from '../api/notifications.api'

export const useNotifications = () => {
  const [notifications, setNotifications] = useState<Notification[]>([])

  const [fetchLoading, setFetchLoading] = useState(false)
  const [createLoading, setCreateLoading] = useState(false)
  const [deleteLoading, setDeleteLoading] = useState<string | null>(null)

  const [error, setError] = useState<string | null>(null)

  // GET
  const fetchNotifications = useCallback(
    async (fromDate?: string, toDate?: string, search?: string, isActive?: string) => {
      try {
        setFetchLoading(true)
        setError(null)

        const rawData = await getNotifications(fromDate, toDate, search, isActive)

        const formatted = rawData.map((item: Notification & { _id?: string }) => ({
          ...item,
          id: item.id || item._id || '',
        }))

        setNotifications(formatted)
      } catch (err) {
        console.error('Failed to fetch notifications:', err)
        setError('Failed to fetch notifications')
      } finally {
        setFetchLoading(false)
      }
    },
    []
  )

  useEffect(() => {
    fetchNotifications()
  }, [fetchNotifications])

  // POST
  const addNotification = async (data: CreateNotificationDTO) => {
    try {
      setCreateLoading(true)
      setError(null)

      const newNotification = (await createNotification(data)) as Notification & { _id?: string }

      setNotifications((prev) => [
        {
          ...newNotification,
          id: newNotification.id || newNotification._id || '',
        },
        ...prev,
      ])
    } catch (err) {
      setError('Failed to create notification')
      throw err
    } finally {
      setCreateLoading(false)
    }
  }

  // DELETE
  const removeNotification = async (id: string) => {
    try {
      setDeleteLoading(id)
      setError(null)

      setNotifications((prev) => prev.filter((n) => n.id !== id))

      await deleteNotification(id)
    } catch (err) {
      console.error('Failed to delete notification:', err)
      setError('Failed to delete notification')
      fetchNotifications() // rollback
    } finally {
      setDeleteLoading(null)
    }
  }

  return {
    notifications,
    fetchLoading,
    createLoading,
    deleteLoading,
    error,
    addNotification,
    removeNotification,
    fetchNotifications,
  }
}
