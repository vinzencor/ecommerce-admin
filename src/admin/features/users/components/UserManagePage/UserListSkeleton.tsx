import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

export default function UserListSkeleton() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="hover:bg-transparent border-gray-100">
            <TableHead className="w-16 font-bold text-gray-600 pl-6">SL</TableHead>
            <TableHead className="font-bold text-gray-600">User Details</TableHead>
            <TableHead className="font-bold text-gray-600">Status</TableHead>
            <TableHead className="font-bold text-gray-600">Joined At</TableHead>
            <TableHead className="w-16 text-right font-bold text-gray-600 pr-6">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {[...Array(5)].map((_, index) => (
            <TableRow key={index} className="border-gray-50">
              {/* SL */}
              <TableCell className="py-4 pl-6">
                <Skeleton className="h-4 w-6 rounded" />
              </TableCell>

              {/* User Details */}
              <TableCell className="py-4">
                <div className="flex items-center gap-3">
                  <Skeleton className="w-10 h-10 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-5 w-32 rounded-lg" />
                    <Skeleton className="h-3 w-48 rounded-md" />
                  </div>
                </div>
              </TableCell>

              {/* Status */}
              <TableCell className="py-4">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-6 w-10 rounded-full" />
                  <Skeleton className="h-6 w-16 rounded-full" />
                </div>
              </TableCell>

              {/* Joined At */}
              <TableCell className="py-4">
                <Skeleton className="h-4 w-24 rounded-md" />
              </TableCell>

              {/* Actions */}
              <TableCell className="py-4 text-right pr-6">
                <div className="flex justify-end">
                  <Skeleton className="h-8 w-8 rounded-full" />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
