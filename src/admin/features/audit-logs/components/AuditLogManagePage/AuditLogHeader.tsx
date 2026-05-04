import { History } from 'lucide-react'

export default function AuditLogHeader() {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-gray-900 rounded-2xl shadow-lg shadow-gray-200">
          <History className="text-white" size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Admin Audit Logs</h1>
          <p className="text-gray-500 font-medium">Monitor system activities and admin actions</p>
        </div>
      </div>
    </div>
  )
}
