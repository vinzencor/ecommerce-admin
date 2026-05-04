import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

export default function BannerListSkeleton() {
  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden">
      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="border-gray-100 hover:bg-transparent">
            <TableHead className="w-16 h-14 pl-6">SL</TableHead>
            <TableHead className="w-20 h-14">Image</TableHead>
            <TableHead className="h-14">Banner Title</TableHead>
            <TableHead className="h-14">Type</TableHead>
            <TableHead className="h-14">Duration</TableHead>
            <TableHead className="h-14 text-center">Status</TableHead>
            <TableHead className="h-14 text-right px-6">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {[...Array(5)].map((_, index) => (
            <TableRow key={index} className="border-gray-50">
              {/* SL */}
              <TableCell className="py-4 pl-6">
                <Skeleton className="h-4 w-4 rounded" />
              </TableCell>

              {/* Image */}
              <TableCell className="py-4">
                <Skeleton className="h-12 w-12 rounded-xl" />
              </TableCell>

              {/* Title + Description */}
              <TableCell className="py-4">
                <div className="space-y-2">
                  <Skeleton className="h-5 w-40 rounded-lg" />
                  <Skeleton className="h-3 w-28 rounded-md" />
                </div>
              </TableCell>

              {/* Type */}
              <TableCell className="py-4">
                <Skeleton className="h-4 w-20 rounded-md" />
              </TableCell>

              {/* Duration */}
              <TableCell className="py-4">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-24 rounded-md" />
                  <Skeleton className="h-3 w-20 rounded-sm" />
                </div>
              </TableCell>

              {/* Status */}
              <TableCell className="py-4">
                <div className="flex justify-center">
                  <Skeleton className="h-6 w-10 rounded-full" />
                </div>
              </TableCell>

              {/* Actions */}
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
