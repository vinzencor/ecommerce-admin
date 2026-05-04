import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import NotificationForm from '@/admin/features/notifications/components/NotificationManageForm/NotificationForm'
import { useNotifications } from '../hooks/useNotifications'
import { type NotificationFormValues } from '../schemas/notification.schema'
import { type CreateNotificationDTO } from '../api/notifications.api'

export default function NotificationFormPage() {
  const navigate = useNavigate()
  const { addNotification, createLoading } = useNotifications()

  const handleSubmit = async (data: NotificationFormValues) => {
    try {
      await addNotification(data as unknown as CreateNotificationDTO)
      toast.success('Notification sent successfully')
      navigate('/admin/notifications')
    } catch (err) {
      console.error('Failed to send notification:', err)
      toast.error('Failed to send notification')
    }
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <NotificationForm onSubmit={handleSubmit} isLoading={createLoading} />
    </div>
  )
}
