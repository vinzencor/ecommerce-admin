import { useEffect, useState, useCallback } from 'react'
import { Users } from 'lucide-react'
import { useDebounce } from '@/hooks/useDebounce'
import UserFilter from '../components/UserManagePage/UserFilter'
import UserList from '../components/UserManagePage/UserList'
import UserPagination from '../components/UserManagePage/UserPagination'
import { getUsers, updateUserStatus, type User, type UsersResponse } from '../api/user.api'
import { toast } from 'sonner'
import { useSearchParams, useNavigate } from 'react-router-dom'

export default function UserManagePage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [users, setUsers] = useState<User[]>([])
  const [metadata, setMetadata] = useState<UsersResponse['metadata']>({})
  const [isLoading, setIsLoading] = useState(false)
  const [updatingUserIds, setUpdatingUserIds] = useState<Set<string>>(new Set())

  // Get current values from URL or defaults
  const searchTerm = searchParams.get('search') || ''
  const statusFilter = searchParams.get('status') || 'all'
  const fromDate = searchParams.get('fromDate') || ''
  const toDate = searchParams.get('toDate') || ''
  const page = parseInt(searchParams.get('page') || '1', 10)
  const limit = 20

  const updateFilters = useCallback(
    (updates: Record<string, string | null>) => {
      const newParams = new URLSearchParams(searchParams)
      Object.entries(updates).forEach(([key, value]) => {
        if (value && value !== 'all') newParams.set(key, value)
        else newParams.delete(key)
      })
      // Reset page to 1 on filter changes if not explicitly setting page
      if (
        !updates.page &&
        (updates.search || updates.status || updates.fromDate || updates.toDate)
      ) {
        newParams.set('page', '1')
      }
      navigate(`?${newParams.toString()}`, { replace: true })
    },
    [searchParams, navigate]
  )

  const setSearchTerm = (value: string) => updateFilters({ search: value })
  const setStatusFilter = (value: string) => updateFilters({ status: value })
  const setFromDate = (value: string) => updateFilters({ fromDate: value, page: '1' })
  const setToDate = (value: string) => updateFilters({ toDate: value, page: '1' })
  const setPage = (value: number) => updateFilters({ page: String(value) })

  // Debounce search term to avoid excessive API calls
  const debouncedSearchTerm = useDebounce(searchTerm, 500)

  const fetchUsers = useCallback(async () => {
    try {
      setIsLoading(true)
      const response = await getUsers(
        debouncedSearchTerm,
        statusFilter,
        fromDate,
        toDate,
        page,
        limit
      )
      setUsers(response.users)
      setMetadata(response.metadata || {})
    } catch (error) {
      console.error('Failed to fetch users:', error)
      toast.error('Failed to load users')
    } finally {
      setIsLoading(false)
    }
  }, [debouncedSearchTerm, statusFilter, fromDate, toDate, page, limit])

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  const handleReset = () => {
    navigate('', { replace: true })
  }

  const handleStatusToggle = async (userId: string, currentStatus: boolean) => {
    try {
      setUpdatingUserIds((prev) => new Set(prev).add(userId))
      const newStatus = !currentStatus
      await updateUserStatus(userId, newStatus)

      // Optimistic update
      setUsers((prev) =>
        prev.map((user) =>
          user.id === userId ? { ...user, status: newStatus ? 'active' : 'inactive' } : user
        )
      )

      toast.success(`User ${newStatus ? 'activated' : 'deactivated'} successfully`)
    } catch (error) {
      console.error('Failed to update status:', error)
      toast.error('Failed to update user status')
    } finally {
      setUpdatingUserIds((prev) => {
        const next = new Set(prev)
        next.delete(userId)
        return next
      })
    }
  }

  // Add local filtering fallback in case API doesn't support the status param
  const filteredUsers = users.filter((user) => {
    if (statusFilter === 'all') return true
    return user.status === statusFilter
  })

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gray-900 rounded-2xl shadow-lg shadow-gray-200">
            <Users className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">User Management</h1>
            <p className="text-gray-500 font-medium">Manage and monitor your platform users</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <UserFilter
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        fromDate={fromDate}
        setFromDate={setFromDate}
        toDate={toDate}
        setToDate={setToDate}
        onReset={handleReset}
      />

      {/* Stats Section (Quick Look) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Users', value: metadata?.total ?? users.length, color: 'blue' },
          {
            label: 'Active Now',
            value: metadata?.active ?? users.filter((u) => u.status === 'active').length,
            color: 'green',
          },
          { label: 'New This Week', value: metadata?.newThisWeek ?? users.length, color: 'blue' },
          {
            label: 'Inactive',
            value: metadata?.inactive ?? users.filter((u) => u.status === 'inactive').length,
            color: 'red',
          },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
              {stat.label}
            </p>
            <p className={`text-2xl font-bold text-gray-900`}>{stat.value.toString()}</p>
          </div>
        ))}
      </div>

      {/* List */}
      <UserList
        users={filteredUsers}
        totalCount={metadata?.total ?? filteredUsers.length}
        isLoading={isLoading}
        isUpdating={(userId) => updatingUserIds.has(userId)}
        onStatusToggle={handleStatusToggle}
      />

      {/* Pagination */}
      {metadata?.total && metadata.total > limit && (
        <UserPagination
          currentPage={page}
          totalPages={Math.ceil(Number(metadata.total) / limit)}
          onPageChange={setPage}
        />
      )}
    </div>
  )
}
