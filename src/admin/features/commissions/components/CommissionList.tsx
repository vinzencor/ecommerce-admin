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
import type { VendorCommission } from '../api/commission.api'

interface CommissionListProps {
  commissions: VendorCommission[]
  isLoading: boolean
  onEdit: (vendor: VendorCommission) => void
  page: number
  limit: number
  totalCount: number
}

export default function CommissionList({
  commissions,
  isLoading,
  onEdit,
  page,
  limit,
  totalCount,
}: CommissionListProps) {
  if (isLoading) {
    return (
      <TableSkeleton
        columns={[
          { label: 'Vendor Name', type: 'text' },
          { label: 'Commission %', type: 'text' },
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
            <TableHead className="w-16 font-bold text-gray-600 pl-6 h-12">SL</TableHead>
            <TableHead className="font-bold text-gray-600 h-12">Vendor Name</TableHead>
            <TableHead className="font-bold text-gray-600 h-12 text-center">Commission %</TableHead>
            <TableHead className="text-right font-bold text-gray-600 h-12 px-6">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {commissions.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="h-48 text-center text-gray-500 font-medium">
                No vendors found.
              </TableCell>
            </TableRow>
          ) : (
            commissions.map((item, index) => (
              <TableRow
                key={item.vendorId}
                className="border-gray-50 hover:bg-gray-50/50 transition-colors group"
              >
                <TableCell className="py-4 pl-6 font-medium text-gray-500">
                  {String(totalCount - ((page - 1) * limit + index)).padStart(2, '0')}
                </TableCell>
                <TableCell className="py-4 font-bold text-gray-900">{item.vendorName}</TableCell>
                <TableCell className="py-4 text-center">
                  <span className="font-black text-lg text-gray-900">
                    {item.commissionPercentage}%
                  </span>
                </TableCell>
                <TableCell className="py-4 text-right px-6">
                  <Button
                    variant="ghost"
                    onClick={() => onEdit(item)}
                    className="h-10 px-4 rounded-xl font-bold text-blue-600 hover:bg-blue-50/50 hover:text-blue-700 transition-all"
                  >
                    <Settings2 size={18} className="mr-2" />
                    Edit Rate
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
