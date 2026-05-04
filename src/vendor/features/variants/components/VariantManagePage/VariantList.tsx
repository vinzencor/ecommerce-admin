import { Layers } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import TableSkeleton from '@/vendor/components/shared/TableSkeleton'
import type { Variant } from '../../api/variant.api'

interface VariantListProps {
  variants: Variant[]
  isLoading: boolean
  isError: boolean
  totalCount: number
  limit: number
  page: number
}

export default function VariantList({
  variants,
  isLoading,
  isError,
  totalCount,
  limit,
  page,
}: VariantListProps) {
  if (isLoading) {
    return (
      <TableSkeleton
        rows={10}
        columns={[
          { label: 'SL No', type: 'number', headClassName: 'pl-6' },
          { label: 'Variant Name', type: 'text' },
          { label: 'Display Label', type: 'text' },
          {
            label: 'Input Type',
            type: 'badge',
            headClassName: 'text-center',
            cellClassName: 'text-center',
          },
          {
            label: 'Status',
            type: 'badge',
            headClassName: 'text-center',
            cellClassName: 'text-center',
          },
        ]}
      />
    )
  }

  if (isError) {
    return (
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-12 flex flex-col items-center justify-center gap-4">
        <p className="text-red-500 font-bold text-lg">Failed to load variants.</p>
        <p className="text-gray-400 font-medium">Please check your connection and try again.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow className="border-gray-100 hover:bg-transparent">
              <TableHead className="w-16 font-bold text-gray-700 h-14 pl-6">SL No</TableHead>
              <TableHead className="font-bold text-gray-700 h-14">Variant Name</TableHead>
              <TableHead className="font-bold text-gray-700 h-14">Display Label</TableHead>
              <TableHead className="font-bold text-gray-700 h-14 text-center">Input Type</TableHead>
              <TableHead className="font-bold text-gray-700 h-14 text-center">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {variants.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-48 text-center text-gray-500 font-medium">
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <Layers className="w-12 h-12 text-gray-200" />
                    <p>No variants found.</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              variants.map((variant, index) => (
                <TableRow
                  key={variant.id}
                  className="border-gray-50 hover:bg-blue-50/30 transition-colors group"
                >
                  <TableCell className="py-4 pl-6 font-medium text-gray-500">
                    {String(totalCount - ((page - 1) * limit + index)).padStart(2, '0')}
                  </TableCell>
                  <TableCell className="py-4 font-bold text-gray-900">{variant.name}</TableCell>
                  <TableCell className="py-4 text-gray-600 font-medium font-inter">
                    {variant.displayLabel}
                  </TableCell>
                  <TableCell className="py-4 text-center">
                    <Badge variant="outline" className="rounded-lg font-bold capitalize px-3">
                      {variant.inputType.toLowerCase()}
                    </Badge>
                  </TableCell>
                  <TableCell className="py-4 text-center">
                    <div className="flex justify-center">
                      <Badge
                        variant="secondary"
                        className={`rounded-full px-4 py-1.5 font-black uppercase text-[10px] tracking-widest ${
                          variant.isActive
                            ? 'bg-green-50 text-green-600 border border-green-100'
                            : 'bg-red-50 text-red-600 border border-red-100'
                        }`}
                      >
                        {variant.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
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
