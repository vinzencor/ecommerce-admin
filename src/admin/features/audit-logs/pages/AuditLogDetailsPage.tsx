import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuditLogDetail } from '../hooks/useAuditLog'
import TableSkeleton from '@/admin/components/shared/TableSkeleton'

// New modular components
import AuditLogDetailsHeader from '../components/AuditLogDetailsPage/AuditLogDetailsHeader'
import AuditLogDetailsGrid from '../components/AuditLogDetailsPage/AuditLogDetailsGrid'
import AuditLogDetailsTable from '../components/AuditLogDetailsPage/AuditLogDetailsTable'

export default function AuditLogDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data, isLoading } = useAuditLogDetail(id)
  const log = data?.data

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="hover:bg-transparent -ml-2 text-gray-400"
        >
          <ArrowLeft size={18} className="mr-2" /> Back
        </Button>
        <TableSkeleton
          columns={[
            { label: 'Property', type: 'text' },
            { label: 'Value', type: 'text' },
          ]}
          rows={10}
        />
      </div>
    )
  }

  if (!log) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-400">Audit log not found</h2>
        <Button onClick={() => navigate('/admin/audit-logs')} className="mt-4">
          Back to Logs
        </Button>
      </div>
    )
  }

  const actionColor =
    log.action === 'CREATE'
      ? 'bg-green-50 text-green-700 border-green-100'
      : log.action === 'UPDATE'
        ? 'bg-blue-50 text-blue-700 border-blue-100'
        : log.action === 'DELETE'
          ? 'bg-red-50 text-red-700 border-red-100'
          : 'bg-gray-50 text-gray-700 border-gray-100'

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20 max-w-7xl mx-auto">
      <AuditLogDetailsHeader
        action={log.action}
        entity={log.entity}
        entityId={log.entityId}
        actionColor={actionColor}
      />

      <AuditLogDetailsGrid
        adminId={log.adminId}
        ipAddress={log.ipAddress}
        userAgent={log.userAgent}
        createdAt={log.createdAt}
      />

      <AuditLogDetailsTable
        action={log.action}
        oldValue={log.oldValue}
        newValue={log.newValue}
        entity={log.entity}
        entityId={log.entityId}
      />
    </div>
  )
}
