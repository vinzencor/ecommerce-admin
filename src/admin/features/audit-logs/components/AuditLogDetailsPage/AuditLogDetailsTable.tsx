import { Terminal, Info } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

interface AuditLogDetailsTableProps {
  action: string
  oldValue: Record<string, unknown> | null
  newValue: Record<string, unknown> | null
  entity?: string
  entityId?: string
}

export default function AuditLogDetailsTable({
  action,
  oldValue,
  newValue,
  entity,
  entityId,
}: AuditLogDetailsTableProps) {
  const hasDiff =
    (action === 'CREATE' && newValue && Object.keys(newValue).length > 0) ||
    (action === 'UPDATE' &&
      ((oldValue && Object.keys(oldValue).length > 0) ||
        (newValue && Object.keys(newValue).length > 0))) ||
    (action === 'DELETE' && oldValue && Object.keys(oldValue).length > 0)

  return (
    <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-8 py-6 border-b border-gray-50 bg-gray-50/30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gray-900 flex items-center justify-center text-white">
            {hasDiff ? <Terminal size={20} /> : <Info size={20} />}
          </div>
          <div>
            <h3 className="text-lg font-black text-gray-900">
              {hasDiff ? 'Activity Summary' : 'Action Details'}
            </h3>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
              {action === 'CREATE'
                ? 'Initial Data and Properties'
                : action === 'UPDATE'
                  ? 'Modified Properties and Values'
                  : 'System Operation Log'}
            </p>
          </div>
        </div>
        {action === 'UPDATE' && hasDiff && (
          <Badge
            variant="secondary"
            className="bg-blue-50 text-blue-700 font-bold px-3 py-1 rounded-lg border border-blue-100"
          >
            Significant Changes Detected
          </Badge>
        )}
      </div>

      <div className="p-0">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50/50">
              <th className="px-8 py-4 text-left text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-100">
                Property
              </th>
              {action === 'UPDATE' && hasDiff ? (
                <>
                  <th className="px-8 py-4 text-left text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-100">
                    Original Value
                  </th>
                  <th className="px-8 py-4 text-left text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-100">
                    New Value
                  </th>
                </>
              ) : (
                <th className="px-8 py-4 text-left text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-100">
                  Value
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {hasDiff ? (
              renderDiff(action, oldValue, newValue)
            ) : (
              <>
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-8 py-4">
                    <span className="text-sm font-bold text-gray-900 capitalize">
                      Action Performed
                    </span>
                  </td>
                  <td className="px-8 py-4">
                    <div className="text-sm font-bold text-blue-700 bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100 inline-block font-mono">
                      {action}
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-8 py-4">
                    <span className="text-sm font-bold text-gray-900 capitalize">
                      Target Entity
                    </span>
                  </td>
                  <td className="px-8 py-4">
                    <div className="text-sm font-medium text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100 inline-block">
                      {entity || 'General'}
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-8 py-4">
                    <span className="text-sm font-bold text-gray-900 capitalize">
                      Entity Identifier
                    </span>
                  </td>
                  <td className="px-8 py-4">
                    <div className="text-sm font-medium text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100 inline-block font-mono">
                      {entityId || 'N/A'}
                    </div>
                  </td>
                </tr>
                <tr>
                  <td colSpan={2} className="px-8 py-6 text-center">
                    <Badge
                      variant="outline"
                      className="text-[10px] font-bold text-gray-400 border-gray-100 px-4 py-1 rounded-full uppercase tracking-tighter shadow-none"
                    >
                      Note: This operation did not record specific property changes.
                    </Badge>
                  </td>
                </tr>
              </>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function renderDiff(
  action: string,
  oldValue: Record<string, unknown> | null,
  newValue: Record<string, unknown> | null
) {
  if (action === 'CREATE') {
    return Object.entries(newValue || {}).map(([key, val]) => (
      <tr key={key} className="hover:bg-gray-50/50 transition-colors">
        <td className="px-8 py-4">
          <span className="text-sm font-bold text-gray-900 capitalize">
            {key.replace(/([A-Z])/g, ' $1')}
          </span>
        </td>
        <td className="px-8 py-4">
          <div className="text-sm font-medium text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100 inline-block max-w-md truncate">
            {formatValue(val)}
          </div>
        </td>
      </tr>
    ))
  }

  if (action === 'UPDATE') {
    const allKeys = Array.from(
      new Set([...Object.keys(oldValue || {}), ...Object.keys(newValue || {})])
    )
    const diffs = allKeys.filter((key) => {
      if (typeof oldValue?.[key] === 'object' || typeof newValue?.[key] === 'object') {
        return JSON.stringify(oldValue?.[key]) !== JSON.stringify(newValue?.[key])
      }
      return oldValue?.[key] !== newValue?.[key]
    })

    if (diffs.length === 0) {
      return (
        <tr>
          <td colSpan={3} className="px-8 py-12 text-center text-gray-400 italic font-medium">
            No specific field changes detected in this update.
          </td>
        </tr>
      )
    }

    return diffs.map((key) => (
      <tr key={key} className="hover:bg-gray-50/50 transition-colors">
        <td className="px-8 py-4">
          <span className="text-sm font-bold text-gray-900 capitalize">
            {key.replace(/([A-Z])/g, ' $1')}
          </span>
        </td>
        <td className="px-8 py-4">
          <div className="text-sm font-medium text-red-600 line-through bg-red-50/50 px-3 py-1.5 rounded-lg border border-red-100 inline-block max-w-md truncate">
            {formatValue(oldValue?.[key])}
          </div>
        </td>
        <td className="px-8 py-4">
          <div className="text-sm font-bold text-green-700 bg-green-50 px-3 py-1.5 rounded-lg border border-green-100 inline-block max-w-md truncate">
            {formatValue(newValue?.[key])}
          </div>
        </td>
      </tr>
    ))
  }

  if (action === 'DELETE') {
    return Object.entries(oldValue || {}).map(([key, val]) => (
      <tr key={key} className="hover:bg-gray-50/50 transition-colors">
        <td className="px-8 py-4">
          <span className="text-sm font-bold text-gray-900 capitalize">
            {key.replace(/([A-Z])/g, ' $1')}
          </span>
        </td>
        <td className="px-8 py-4">
          <div className="text-sm font-medium text-gray-400 line-through bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100 inline-block max-w-md truncate">
            {formatValue(val)}
          </div>
        </td>
      </tr>
    ))
  }

  return null
}

function formatValue(val: unknown): string {
  if (val === null || val === undefined) return 'None'
  if (typeof val === 'boolean') return val ? 'Yes' : 'No'
  if (typeof val === 'object') return '{...}'
  return String(val)
}
