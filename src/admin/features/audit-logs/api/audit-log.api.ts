import api from '@/lib/axios'
import type { AuditLogListResponse, AuditLogResponse } from '../schemas/audit-log.schema'

export const getAuditLogs = async (
  page = 1,
  limit = 20,
  search?: string,
  fromDate?: string,
  toDate?: string
): Promise<AuditLogListResponse> => {
  const response = await api.get('/admin-audit-logs', {
    params: { page, limit, search, fromDate, toDate },
  })
  return response.data
}

export const getAuditLogById = async (id: string): Promise<AuditLogResponse> => {
  const response = await api.get(`/admin-audit-logs/${id}`)
  return response.data
}
