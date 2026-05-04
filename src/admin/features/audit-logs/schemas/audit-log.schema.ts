export interface AuditLog {
  id: string
  adminId: string
  action: 'CREATE' | 'UPDATE' | 'DELETE' | string
  entity: string
  entityId: string
  oldValue: Record<string, unknown> | null
  newValue: Record<string, unknown> | null
  ipAddress: string
  userAgent: string
  createdAt: string
}

export interface AuditLogListResponse {
  success: boolean
  message: string
  data: {
    logs: AuditLog[]
    pagination: {
      total: number
      page: number
      limit: number
    }
  }
}

export interface AuditLogResponse {
  success: boolean
  message: string
  data: AuditLog
}
