import { Bell } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'

export interface NotificationRow {
  id: string
  notification: string
  status: 'Sent' | 'Pending' | 'Failed'
  sentAt: string
  imageUrl?: string
}

interface NotificationListProps {
  items: NotificationRow[]
  totalCount: number
  page?: number
  limit?: number
}

export default function NotificationList({
  items,
  totalCount,
  page = 1,
  limit = items.length,
}: NotificationListProps) {
  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden">
      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="border-gray-100 hover:bg-transparent">
            <TableHead className="w-16 font-bold text-gray-700 h-14 pl-6">SL</TableHead>
            <TableHead className="font-bold text-gray-700 h-14">Notification</TableHead>
            <TableHead className="font-bold text-gray-700 h-14 text-center">Status</TableHead>
            <TableHead className="text-right font-bold text-gray-700 h-14 px-6">Sent At</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="h-48 text-center text-gray-500 font-medium">
                No notifications found.
              </TableCell>
            </TableRow>
          ) : (
            items.map((item, index) => (
              <TableRow
                key={item.id}
                className="border-gray-50 hover:bg-gray-50/50 transition-colors group"
              >
                <TableCell className="py-5 pl-6 font-medium text-gray-400 text-xs">
                  {String(totalCount - ((page - 1) * limit + index)).padStart(2, '0')}
                </TableCell>
                <TableCell className="py-5">
                  <div className="flex items-center gap-3">
                    {item.imageUrl ? (
                      <div className="h-10 w-10 rounded-xl overflow-hidden border border-gray-100 shadow-sm bg-gray-50">
                        <img
                          src={item.imageUrl}
                          alt="Notification"
                          className="h-full w-full object-cover transition-transform group-hover:scale-110"
                        />
                      </div>
                    ) : (
                      <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100 transition-colors group-hover:bg-blue-100">
                        <Bell className="h-5 w-5" />
                      </div>
                    )}
                    <div>
                      <span className="font-bold text-gray-900 block group-hover:text-blue-600 transition-colors">
                        {item.notification}
                      </span>
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                        ID: {item.id.slice(0, 8)}...
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-5 text-center">
                  <Badge
                    className={`font-black px-3 py-1.5 rounded-lg border-0 shadow-sm ${
                      item.status === 'Sent'
                        ? 'bg-emerald-50 text-emerald-700'
                        : item.status === 'Pending'
                          ? 'bg-yellow-50 text-yellow-700'
                          : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {item.status.toUpperCase()}
                  </Badge>
                </TableCell>
                <TableCell className="py-5 text-right pr-6">
                  <div className="flex flex-col items-end">
                    <span className="text-sm font-bold text-gray-700">{item.sentAt}</span>
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                      SCHEDULED
                    </span>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
