import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { format } from 'date-fns'
import TableSkeleton from '@/admin/components/shared/TableSkeleton'
import { History } from 'lucide-react'
import type { SpinRecord } from '../../api/reward.api'

const columns = [
  { label: 'SL', key: 'sl', headClassName: 'w-16 pl-6' },
  { label: 'User', key: 'userName' },
  { label: 'Reward Won', key: 'rewardWon' },
  { label: 'Date', key: 'date' },
  { label: 'Expiry', key: 'expiry' },
  { label: 'Status', key: 'status', headClassName: 'text-right px-6' },
]

interface SpinHistoryListProps {
  history: SpinRecord[]
  isLoading: boolean
  page: number
  limit: number
  totalCount: number
}

export default function SpinHistoryList({
  history,
  isLoading,
  page,
  limit,
  totalCount,
}: SpinHistoryListProps) {
  if (isLoading) {
    return <TableSkeleton columns={columns} rows={5} />
  }

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Claimed':
        return 'bg-green-50 text-green-600'
      case 'Pending':
        return 'bg-yellow-50 text-yellow-600'
      case 'Expired':
        return 'bg-red-50 text-red-600'
      default:
        return 'bg-gray-50 text-gray-600'
    }
  }

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow className="border-gray-100 hover:bg-transparent">
              <TableHead className="w-16 font-bold text-gray-600 h-12 pl-6">SL</TableHead>
              <TableHead className="font-bold text-gray-600 h-12">User</TableHead>
              <TableHead className="font-bold text-gray-600 h-12">Reward Won</TableHead>
              <TableHead className="font-bold text-gray-600 h-12">Date</TableHead>
              <TableHead className="font-bold text-gray-600 h-12">Expiry</TableHead>
              <TableHead className="text-right font-bold text-gray-600 h-12 px-6">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableSkeleton columns={columns} rows={5} />
            ) : !history || history.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-48 text-center text-gray-500 font-medium">
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <History className="w-12 h-12 text-gray-200" />
                    <p>No spin history found.</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              history.map((record, index) => (
                <TableRow
                  key={record.id}
                  className="border-gray-50 hover:bg-gray-50/50 transition-colors group"
                >
                  <TableCell className="py-4 pl-6 font-medium text-gray-500">
                    {String(totalCount - ((page - 1) * limit + index)).padStart(2, '0')}
                  </TableCell>
                  <TableCell className="py-4 font-bold text-gray-900">{record.userName}</TableCell>
                  <TableCell className="py-4 font-medium text-gray-700">
                    {record.rewardWon}
                  </TableCell>
                  <TableCell className="py-4 font-medium text-gray-500">
                    {format(new Date(record.date), 'MMM dd, yyyy HH:mm')}
                  </TableCell>
                  <TableCell className="py-4 font-medium text-gray-500">
                    {format(new Date(record.expiry), 'MMM dd, yyyy HH:mm')}
                  </TableCell>
                  <TableCell className="py-4 text-right px-6">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusStyle(
                        record.status
                      )}`}
                    >
                      {record.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
