import api from '@/lib/axios'

export interface User {
  id: string
  name: string
  email: string
  role: string
  status: 'active' | 'inactive' | 'blocked'
  createdAt: string
  joinedThisWeek: string
  customId?: string
}

export interface UsersResponse {
  users: User[]
  metadata: {
    total?: number
    active?: number
    inactive?: number
    blocked?: number
    [key: string]: string | number | boolean | null | undefined | object
  }
}

export const getUsers = async (
  search: string = '',
  status: string = 'all',
  fromDate?: string,
  toDate?: string,
  page: number = 1,
  limit: number = 20
): Promise<UsersResponse> => {
  const params = new URLSearchParams()
  if (search) params.append('search', search)
  params.append('page', String(page))
  params.append('limit', String(limit))

  // Map status to isActive as requested: isActive=false
  if (status === 'active') params.append('isActive', 'true')
  else if (status === 'inactive') params.append('isActive', 'false')

  if (fromDate) params.append('fromDate', fromDate)
  if (toDate) params.append('toDate', toDate)

  const queryString = params.toString()
  const url = queryString ? `/admin/users?${queryString}` : '/admin/users'
  const response = await api.get(url)
  const res = response.data

  let rawData: Record<string, unknown>[] = []
  let metadata: Record<string, unknown> = {}

  if (Array.isArray(res)) {
    rawData = res as Record<string, unknown>[]
  } else if (res && typeof res === 'object') {
    const data = (res.data || res) as Record<string, unknown>
    const potential = data.users || data.items || (Array.isArray(data) ? data : null)

    if (Array.isArray(potential)) {
      rawData = potential as Record<string, unknown>[]
      metadata = (data.pagination || data.metadata || res.metadata || {}) as Record<string, unknown>
    } else if (Array.isArray(data.data)) {
      rawData = data.data as Record<string, unknown>[]
      metadata = (data.metadata || res.metadata || {}) as Record<string, unknown>
    }
  }

  // Ensure every user has a status string for the UI
  // Map snake_case is_active or is_verified to status string
  const users = rawData.map((user: Record<string, unknown>): User => {
    const isActive = (user.is_active ?? user.isActive ?? true) as boolean
    const statusVal = (user.status || (isActive ? 'active' : 'inactive')) as string
    const status = statusVal.toLowerCase()

    return {
      id: String(user.id || ''),
      customId: String(user.customId || user.custom_id || ''),
      name: String(user.name || ''),
      email: String(user.email || ''),
      role: String(user.role || ''),
      createdAt: String(user.createdAt || ''),
      joinedThisWeek: String(user.joinedThisWeek || ''),
      status: (status === 'active' || status === 'inactive' || status === 'blocked'
        ? status
        : 'inactive') as User['status'],
    }
  })

  // Normalize metadata for UI (Total, etc.)
  if (typeof metadata.total === 'string' || typeof metadata.total === 'number') {
    metadata.total = Number(metadata.total)
  }

  return {
    users,
    metadata: metadata as unknown as UsersResponse['metadata'],
  }
}

export const updateUserStatus = async (userId: string, isActive: boolean): Promise<User> => {
  const response = await api.patch(`/admin/users/${userId}`, { isActive })
  return response.data
}
