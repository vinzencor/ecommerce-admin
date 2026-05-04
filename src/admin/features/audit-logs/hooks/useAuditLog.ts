import { useQuery } from '@tanstack/react-query'
import { getAuditLogs, getAuditLogById } from '../api/audit-log.api'

export const useAuditLogs = (
  page = 1,
  limit = 20,
  search?: string,
  fromDate?: string,
  toDate?: string
) => {
  return useQuery({
    queryKey: ['audit-logs', page, limit, search, fromDate, toDate],
    queryFn: () => getAuditLogs(page, limit, search, fromDate, toDate),
  })
}

export const useAuditLogDetail = (id: string | undefined) => {
  return useQuery({
    queryKey: ['audit-log', id],
    queryFn: () => getAuditLogById(id!),
    enabled: !!id,
  })
}
