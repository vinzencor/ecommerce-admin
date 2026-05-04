import { LayoutGrid, CheckCircle2, XCircle } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import TableSkeleton, { type SkeletonColumn } from '@/vendor/components/shared/TableSkeleton'
import type { Category } from '@/vendor/features/category/api/category.api'
import { format } from 'date-fns'

interface CategoryListProps {
  categories: Category[]
  isLoading: boolean
  isError: boolean
  totalCount: number
  limit: number
  page: number
  level: 'TITLE' | 'MAIN' | 'SUB'
}

export default function CategoryList({
  categories,
  isLoading,
  isError,
  totalCount,
  limit,
  page,
  level,
}: CategoryListProps) {
  if (isLoading) {
    const columns: SkeletonColumn[] = [
      { label: 'SL No', type: 'number', headClassName: 'pl-6' },
      { label: 'Image', type: 'image' },
      { label: 'Category Name', type: 'text' },
      ...(level !== 'TITLE'
        ? [
            {
              label: `Parent (${level === 'MAIN' ? 'Title' : 'Main'})`,
              type: 'text' as const,
            },
          ]
        : []),
      { label: 'Created Date', type: 'text' },
      {
        label: 'Status',
        type: 'badge',
        headClassName: 'text-center',
        cellClassName: 'text-center',
      },
    ]
    return <TableSkeleton rows={10} columns={columns} />
  }

  if (isError) {
    return (
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-12 flex flex-col items-center justify-center gap-4 animate-in fade-in duration-500">
        <p className="text-red-500 font-bold text-lg">Failed to load categories.</p>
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
              <TableHead className="w-16 font-bold text-gray-700 h-14 pl-6">SL No</TableHead>
              <TableHead className="w-20 font-bold text-gray-700 h-14">Image</TableHead>
              <TableHead className="font-bold text-gray-700 h-14">Category Name</TableHead>
              {level !== 'TITLE' && (
                <TableHead className="font-bold text-gray-700 h-14">
                  Parent ({level === 'MAIN' ? 'Title' : 'Main'})
                </TableHead>
              )}
              <TableHead className="font-bold text-gray-700 h-14">Created Date</TableHead>
              <TableHead className="font-bold text-gray-700 h-14 text-center">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={level === 'TITLE' ? 5 : 6}
                  className="h-48 text-center text-gray-500 font-medium"
                >
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <LayoutGrid className="w-12 h-12 text-gray-200" />
                    <p>No categories found.</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              categories.map((category, index) => (
                <TableRow
                  key={category.id}
                  className="border-gray-50 hover:bg-indigo-50/30 transition-colors group"
                >
                  <TableCell className="py-4 pl-6 font-medium text-gray-500">
                    {String(totalCount - ((page - 1) * limit + index)).padStart(2, '0')}
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-50 border border-gray-100 shadow-sm flex items-center justify-center">
                      {category.image ? (
                        <img
                          src={category.image}
                          alt={category.name}
                          className="w-full h-full object-contain p-1 transition-transform group-hover:scale-110 duration-500"
                        />
                      ) : (
                        <LayoutGrid className="w-5 h-5 text-gray-300" />
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="font-bold text-gray-900">{category.name}</div>
                  </TableCell>
                  {level !== 'TITLE' && (
                    <TableCell className="py-4 font-medium text-gray-600">
                      {category.parent?.name || 'N/A'}
                    </TableCell>
                  )}
                  <TableCell className="py-4 font-medium text-gray-600">
                    {category.createdAt
                      ? format(new Date(category.createdAt), 'MMM dd, yyyy')
                      : 'N/A'}
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="flex justify-center">
                      <Badge
                        variant="secondary"
                        className={`
                          px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest
                          ${
                            category.isActive
                              ? 'bg-green-50 text-green-600 border border-green-100'
                              : 'bg-red-50 text-red-600 border border-red-100'
                          }
                        `}
                      >
                        <div className="flex items-center gap-1.5">
                          {category.isActive ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                          {category.isActive ? 'Active' : 'Inactive'}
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
