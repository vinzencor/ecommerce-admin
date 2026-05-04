import { Tag, CheckCircle2, XCircle } from 'lucide-react'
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
import type { Brand } from '../../api/brand.api'

interface BrandListProps {
  brands: Brand[]
  isLoading: boolean
  isError: boolean
  totalCount: number
  limit: number
  page: number
}

export default function BrandList({
  brands,
  isLoading,
  isError,
  totalCount,
  limit,
  page,
}: BrandListProps) {
  if (isLoading) {
    return (
      <TableSkeleton
        rows={10}
        columns={[
          { label: 'SL', type: 'number', headClassName: 'pl-6' },
          { label: 'Logo', type: 'image' },
          { label: 'Brand Name', type: 'text' },
          { label: 'Category', type: 'text' },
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
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-12 flex flex-col items-center justify-center gap-4 animate-in fade-in duration-500">
        <p className="text-red-500 font-bold text-lg">Failed to load brands.</p>
        <p className="text-gray-400 font-medium">Please check your connection and try again.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4 animate-in fade-in duration-700">
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow className="border-gray-100 hover:bg-transparent">
              <TableHead className="w-16 font-bold text-gray-700 h-14 pl-6">SL</TableHead>
              <TableHead className="w-20 font-bold text-gray-700 h-14">Logo</TableHead>
              <TableHead className="font-bold text-gray-700 h-14">Brand Name</TableHead>
              <TableHead className="font-bold text-gray-700 h-14">Category</TableHead>
              <TableHead className="font-bold text-gray-700 h-14 text-center">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {brands.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-48 text-center text-gray-500 font-medium">
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <Tag className="w-12 h-12 text-gray-200" />
                    <p>No brands found.</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              brands.map((brand, index) => (
                <TableRow
                  key={brand.id}
                  className="border-gray-50 hover:bg-indigo-50/30 transition-colors group"
                >
                  <TableCell className="py-4 pl-6 font-medium text-gray-500">
                    {String(totalCount - ((page - 1) * limit + index)).padStart(2, '0')}
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-50 border border-gray-100 shadow-sm flex items-center justify-center">
                      {brand.image ? (
                        <img
                          src={brand.image}
                          alt={brand.brandName}
                          className="w-full h-full object-contain p-1 transition-transform group-hover:scale-110 duration-500"
                        />
                      ) : (
                        <Tag className="w-5 h-5 text-gray-300" />
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="font-bold text-gray-900">{brand.brandName}</div>
                  </TableCell>
                  <TableCell className="py-4">
                    <span className="text-sm font-medium text-gray-700">{brand.category}</span>
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="flex justify-center">
                      <Badge
                        variant="secondary"
                        className={`
                          px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest
                          ${
                            brand.isActive
                              ? 'bg-green-50 text-green-600 border border-green-100'
                              : 'bg-red-50 text-red-600 border border-red-100'
                          }
                        `}
                      >
                        <div className="flex items-center gap-1.5">
                          {brand.isActive ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                          {brand.isActive ? 'Active' : 'Inactive'}
                        </div>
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
