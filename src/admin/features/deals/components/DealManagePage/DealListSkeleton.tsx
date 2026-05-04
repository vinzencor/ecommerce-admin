import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

export default function DealListSkeleton() {
  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden">
      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="border-gray-100 hover:bg-transparent">
            <TableHead className="w-16 font-bold text-gray-700 h-14 pl-6">SL</TableHead>
            <TableHead className="font-bold text-gray-700 h-14">Product Details</TableHead>
            <TableHead className="font-bold text-gray-700 h-14 text-center">Discount</TableHead>
            <TableHead className="font-bold text-gray-700 h-14 text-center">Schedule</TableHead>
            <TableHead className="font-bold text-gray-700 h-14 text-center">Status</TableHead>
            <TableHead className="text-right font-bold text-gray-700 h-14 px-6">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {[...Array(5)].map((_, index) => (
            <TableRow key={index} className="border-gray-50">
              <TableCell className="py-4 pl-6">
                <Skeleton className="h-4 w-4 rounded" />
              </TableCell>
              <TableCell className="py-4">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-10 w-10 rounded-xl" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-40 rounded-lg" />
                    <Skeleton className="h-3 w-20 rounded-md" />
                  </div>
                </div>
              </TableCell>
              <TableCell className="py-4">
                <Skeleton className="h-7 w-20 rounded-lg" />
              </TableCell>
              <TableCell className="py-4">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-24 rounded-md" />
                  <Skeleton className="h-3 w-16 rounded-sm" />
                </div>
              </TableCell>
              <TableCell className="py-4 text-center">
                <div className="flex justify-center">
                  <Skeleton className="h-6 w-10 rounded-full" />
                </div>
              </TableCell>
              <TableCell className="py-4 text-right px-6">
                <div className="flex justify-end">
                  <Skeleton className="h-8 w-8 rounded-xl" />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
