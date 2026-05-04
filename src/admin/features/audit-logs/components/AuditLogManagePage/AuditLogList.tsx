import { useNavigate } from 'react-router-dom'
import { Eye, Layers } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { AuditLog } from '../../schemas/audit-log.schema'

interface AuditLogListProps {
  logs: AuditLog[]
  pagination: { total: number; page: number; limit: number }
  page: number
  limit: number
}

export default function AuditLogList({ logs, pagination, page, limit }: AuditLogListProps) {
  const navigate = useNavigate()

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden">
      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="border-gray-100 hover:bg-transparent">
            <TableHead className="w-16 font-bold text-gray-700 h-14 pl-6 text-center">SL</TableHead>
            <TableHead className="font-bold text-gray-700 h-14">Action & Entity</TableHead>
            <TableHead className="font-bold text-gray-700 h-14">Admin ID</TableHead>
            <TableHead className="font-bold text-gray-700 h-14">IP Address</TableHead>
            <TableHead className="font-bold text-gray-700 h-14">Date & Time</TableHead>
            <TableHead className="text-right font-bold text-gray-700 h-14 px-6">View</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {logs.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="h-48 text-center text-gray-500 font-medium">
                <div className="flex flex-col items-center justify-center space-y-3">
                  <Layers className="w-12 h-12 text-gray-200" />
                  <p>No audit logs found.</p>
                </div>
              </TableCell>
            </TableRow>
          ) : (
            logs.map((log, index) => {
              const actionColor =
                log.action === 'CREATE'
                  ? 'bg-green-50 text-green-700'
                  : log.action === 'UPDATE'
                    ? 'bg-blue-50 text-blue-700'
                    : log.action === 'DELETE'
                      ? 'bg-red-50 text-red-700'
                      : 'bg-gray-50 text-gray-700'

              return (
                <TableRow
                  key={log.id}
                  className="border-gray-50 hover:bg-gray-50/50 transition-colors group cursor-pointer"
                  onClick={() => navigate(`/admin/audit-logs/${log.id}`)}
                >
                  <TableCell className="py-4 pl-6 font-medium text-gray-500 text-xs text-center border-r border-gray-50/50">
                    {String(pagination.total - ((page - 1) * limit + index)).padStart(2, '0')}
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="flex items-center gap-3">
                      <Badge
                        variant="secondary"
                        className={`font-black text-[10px] px-2 py-0.5 rounded-md ${actionColor}`}
                      >
                        {log.action}
                      </Badge>
                      <span className="font-bold text-gray-900">{log.entity}</span>
                    </div>
                    <div className="text-[10px] text-gray-400 font-medium mt-1 uppercase tracking-wider">
                      ID: {log.entityId}
                    </div>
                  </TableCell>
                  <TableCell className="py-4 font-semibold text-gray-600 text-sm">
                    {log.adminId?.split('-')[0]}...
                  </TableCell>
                  <TableCell className="py-4 font-medium text-gray-500 text-sm">
                    {log.ipAddress}
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="text-sm font-bold text-gray-900">
                      {new Date(log.createdAt).toLocaleDateString()}
                    </div>
                    <div className="text-xs text-gray-400 font-medium">
                      {new Date(log.createdAt).toLocaleTimeString()}
                    </div>
                  </TableCell>
                  <TableCell className="py-4 text-right px-6">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-10 w-10 rounded-xl hover:bg-white hover:shadow-md transition-all text-gray-400 hover:text-gray-900 shadow-none border-none"
                      onClick={(e) => {
                        e.stopPropagation()
                        navigate(`/admin/audit-logs/${log.id}`)
                      }}
                    >
                      <Eye size={18} />
                    </Button>
                  </TableCell>
                </TableRow>
              )
            })
          )}
        </TableBody>
      </Table>
    </div>
  )
}
