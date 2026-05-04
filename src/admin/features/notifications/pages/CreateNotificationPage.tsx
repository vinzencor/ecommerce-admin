import NotificationForm from '../components/NotificationManageForm/NotificationForm'
import { useNotifications } from '../hooks/useNotifications'
import { toast } from 'sonner'
import { useNavigate } from 'react-router-dom'
import { type NotificationFormValues } from '../schemas/notification.schema'
import { type CreateNotificationDTO } from '../api/notifications.api'

export default function CreateNotificationPage() {
  const { addNotification, createLoading } = useNotifications()
  const navigate = useNavigate()

  const handleSubmit = async (data: NotificationFormValues) => {
    try {
      // Assuming addNotification can handle the validated data
      await addNotification(data as unknown as CreateNotificationDTO)

      toast.success('Notification sent successfully')
      navigate('/admin/notifications')
    } catch {
      toast.error('Failed to send notification')
    }
  }

  return <NotificationForm onSubmit={handleSubmit} isLoading={createLoading} />
}
