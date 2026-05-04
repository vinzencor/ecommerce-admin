import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useNotifications } from '../hooks/useNotifications'
import { type Notification } from '../api/notifications.api'
import { useDebounce } from '@/hooks/useDebounce'
import NotificationHeader from '../components/NotificationManageForm/NotificationHeader'
import NotificationList, {
  type NotificationRow,
} from '../components/NotificationManageForm/NotificationList'
import NotificationListSkeleton from '../components/NotificationManageForm/NotificationListSkeleton'
import NotificationPagination from '../components/NotificationManageForm/NotificationPagination'

export default function NotificationListPage() {
  const navigate = useNavigate()
  const { notifications, fetchLoading, fetchNotifications } = useNotifications()
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [page, setPage] = useState(1)
  const limit = 10

  const debouncedSearchTerm = useDebounce(searchTerm, 500)

  useEffect(() => {
    fetchNotifications(startDate, endDate, debouncedSearchTerm, statusFilter)
  }, [fetchNotifications, startDate, endDate, debouncedSearchTerm, statusFilter])

  const handleSearchChange = (val: string) => {
    setSearchTerm(val)
    setPage(1)
  }

  const handleStatusChange = (val: string) => {
    setStatusFilter(val)
    setPage(1)
  }

  const handleStartDateChange = (val: string) => {
    setStartDate(val)
    setPage(1)
  }

  const handleEndDateChange = (val: string) => {
    setEndDate(val)
    setPage(1)
  }

  const handleSendNotification = () => {
    navigate('/admin/notifications/new')
  }

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return 'Just now'
    const d = new Date(dateStr)
    if (isNaN(d.getTime())) return dateStr
    const date = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    const time = d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
    return `${date}, ${time}`
  }

  if (fetchLoading) {
    return (
      <div className="space-y-6">
        <NotificationHeader
          onSend={handleSendNotification}
          startDate={startDate}
          endDate={endDate}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
        />
        <NotificationListSkeleton />
      </div>
    )
  }

  const mappedNotifications: NotificationRow[] = notifications.map(
    (n: Notification): NotificationRow => ({
      id: n.id,
      notification: n.title,
      status: 'Sent',
      sentAt: formatDate(n.sentAt || n.createdAt),
      imageUrl: n.image,
    })
  )

  const totalCount = mappedNotifications.length
  const totalPages = Math.ceil(totalCount / limit)
  const paginatedNotifications = mappedNotifications.slice((page - 1) * limit, page * limit)

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <NotificationHeader
        onSend={handleSendNotification}
        startDate={startDate}
        endDate={endDate}
        onStartDateChange={handleStartDateChange}
        onEndDateChange={handleEndDateChange}
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        statusFilter={statusFilter}
        onStatusChange={handleStatusChange}
      />
      <NotificationList
        items={paginatedNotifications}
        totalCount={totalCount}
        page={page}
        limit={limit}
      />

      {totalPages > 1 && (
        <NotificationPagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      )}
    </div>
  )
}
