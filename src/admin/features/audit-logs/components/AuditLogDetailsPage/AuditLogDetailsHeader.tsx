import { useNavigate } from 'react-router-dom'
import { ArrowLeft, History } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

interface AuditLogDetailsHeaderProps {
  action: string
  entity: string
  entityId: string
  actionColor: string
}

export default function AuditLogDetailsHeader({
  action,
  entity,
  entityId,
  actionColor,
}: AuditLogDetailsHeaderProps) {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col gap-6">
      <Button
        variant="ghost"
        onClick={() => navigate('/admin/audit-logs')}
        className="w-fit hover:bg-gray-100 rounded-xl text-gray-500 font-bold -ml-2"
      >
        <ArrowLeft size={18} className="mr-2" /> Back to List
      </Button>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="p-4 bg-gray-900 rounded-[24px] shadow-xl shadow-gray-200 text-white">
            <History size={28} />
          </div>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-3xl font-black tracking-tight text-gray-900">Log Details</h1>
              <Badge
                variant="outline"
                className={`px-3 py-0.5 rounded-full uppercase text-[10px] font-black border ${actionColor}`}
              >
                {action}
              </Badge>
            </div>
            <p className="text-gray-500 font-semibold tracking-wide flex items-center gap-2">
              <span className="text-gray-900">{entity}</span>
              <span className="text-gray-300">/</span>
              <span className="text-xs font-mono bg-gray-50 px-2 py-0.5 rounded border border-gray-100">
                {entityId}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
