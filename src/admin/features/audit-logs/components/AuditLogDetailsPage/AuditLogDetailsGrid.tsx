import { Cpu, Clock, Shield } from 'lucide-react'

interface AuditLogDetailsGridProps {
  adminId: string
  ipAddress: string
  userAgent: string
  createdAt: string
}

export default function AuditLogDetailsGrid({
  adminId,
  ipAddress,
  userAgent,
  createdAt,
}: AuditLogDetailsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-3 text-gray-400">
          <Shield size={18} />
          <span className="text-[10px] font-black uppercase tracking-widest">Administrator</span>
        </div>
        <div>
          <p className="text-lg font-bold text-gray-900">{adminId}</p>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-tighter">System ID</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-3 text-gray-400">
          <Cpu size={18} />
          <span className="text-[10px] font-black uppercase tracking-widest">Source Context</span>
        </div>
        <div>
          <p className="text-lg font-bold text-gray-900">{ipAddress}</p>
          <p
            className="text-xs text-gray-400 font-bold uppercase tracking-tighter truncate"
            title={userAgent}
          >
            {userAgent}
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-3 text-gray-400">
          <Clock size={18} />
          <span className="text-[10px] font-black uppercase tracking-widest">Timestamp</span>
        </div>
        <div>
          <p className="text-lg font-bold text-gray-900">
            {new Date(createdAt).toLocaleTimeString()}
          </p>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-tighter">
            {new Date(createdAt).toLocaleDateString(undefined, { dateStyle: 'full' })}
          </p>
        </div>
      </div>
    </div>
  )
}
