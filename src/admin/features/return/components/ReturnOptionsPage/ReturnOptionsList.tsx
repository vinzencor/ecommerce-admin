import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Settings2 } from 'lucide-react'
import TableSkeleton from '@/admin/components/shared/TableSkeleton'
import { Badge } from '@/components/ui/badge'
import type { ReturnOption } from '../../api/return-options.api'

interface ReturnOptionsListProps {
  options: ReturnOption[]
  isLoading: boolean
  onEdit: (option: ReturnOption) => void
}

export default function ReturnOptionsList({ options, isLoading, onEdit }: ReturnOptionsListProps) {
  if (isLoading) {
    return (
      <TableSkeleton
        columns={[
          { label: 'Reason', type: 'text' },
          { label: 'Status', type: 'text' },
          { label: 'Action', type: 'action', headClassName: 'text-right px-6' },
        ]}
        rows={5}
      />
    )
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="border-gray-100 hover:bg-transparent">
            <TableHead className="w-20 font-bold text-gray-600 pl-6 h-12">ID</TableHead>
            <TableHead className="font-bold text-gray-600 h-12">Reason</TableHead>
            <TableHead className="font-bold text-gray-600 h-12 text-center">Status</TableHead>
            <TableHead className="text-right font-bold text-gray-600 h-12 px-6">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {options.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="h-48 text-center text-gray-500 font-medium">
                No return options found.
              </TableCell>
            </TableRow>
          ) : (
            options.map((item) => (
              <TableRow
                key={item.id}
                className="border-gray-50 hover:bg-gray-50/50 transition-colors group"
              >
                <TableCell className="py-4 pl-6 font-bold text-gray-500">{item.id}</TableCell>
                <TableCell className="py-4 font-bold text-gray-900">{item.reason}</TableCell>
                <TableCell className="py-4 text-center">
                  <Badge
                    variant="outline"
                    className={`border-0 font-bold px-3 py-1 rounded-full ${
                      item.status === 'Active'
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'bg-rose-50 text-rose-600'
                    }`}
                  >
                    {item.status}
                  </Badge>
                </TableCell>
                <TableCell className="py-4 text-right px-6">
                  <Button
                    variant="ghost"
                    onClick={() => onEdit(item)}
                    className="h-10 px-4 rounded-xl font-bold text-blue-600 hover:bg-blue-50/50 hover:text-blue-700 transition-all"
                  >
                    <Settings2 size={18} className="mr-2" />
                    Edit Reason
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
