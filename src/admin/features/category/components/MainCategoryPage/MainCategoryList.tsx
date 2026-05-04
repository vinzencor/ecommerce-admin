import { Edit2, MoreHorizontal, ImageIcon as ImageIconLucide } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { format } from 'date-fns'
import type { Category } from '../../api/category.api'
import TableSkeleton from '@/admin/components/shared/TableSkeleton'

interface MainCategoryListProps {
  categories: Category[]
  isLoading: boolean
  isError: boolean
  onEdit: (id: string) => void
  onToggle: (id: string) => void
  isToggling: boolean
  togglingId: string | null
  totalCount: number
  limit: number
  page: number
}

export default function MainCategoryList({
  categories,
  isLoading,
  isError,
  onEdit,
  onToggle,
  isToggling,
  togglingId,
  totalCount,
  limit,
  page,
}: MainCategoryListProps) {
  if (isLoading) {
    return (
      <TableSkeleton
        rows={6}
        columns={[
          { label: 'SL No', type: 'number', headClassName: 'pl-6' },
          { label: 'Image', type: 'image' },
          { label: 'Category Name', type: 'text' },
          { label: 'Parent Category', type: 'text' },
          {
            label: 'Created Date',
            type: 'text',
            headClassName: 'hidden md:table-cell',
            cellClassName: 'hidden md:table-cell',
          },
          { label: 'Status', type: 'toggle', headClassName: 'text-center' },
          {
            label: 'Actions',
            type: 'action',
            headClassName: 'text-right px-6',
            cellClassName: 'text-right px-6',
          },
        ]}
      />
    )
  }

  if (isError) {
    return (
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-12 flex flex-col items-center justify-center gap-4">
        <p className="text-red-500 font-bold text-lg">Failed to load categories.</p>
        <p className="text-gray-400">Please check your connection and try again.</p>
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
              <TableHead className="w-20 font-bold text-gray-700 h-14">Image</TableHead>
              <TableHead className="font-bold text-gray-700 h-14">Category Name</TableHead>
              <TableHead className="font-bold text-gray-700 h-14">Parent (Title)</TableHead>
              <TableHead className="hidden md:table-cell font-bold text-gray-700 h-14">
                Created Date
              </TableHead>
              <TableHead className="font-bold text-gray-700 h-14 text-center">Status</TableHead>
              <TableHead className="text-right font-bold text-gray-700 h-14 px-6">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-48 text-center">
                  <div className="flex flex-col items-center justify-center space-y-3 text-gray-400">
                    <ImageIconLucide className="w-12 h-12 opacity-20" />
                    <p className="font-medium">No categories found. Start by adding one!</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              categories.map((category, index) => (
                <TableRow
                  key={category.id}
                  className="border-gray-50 hover:bg-blue-50/30 transition-colors group"
                >
                  <TableCell className="py-4 pl-6 font-medium text-gray-500">
                    {String(totalCount - ((page - 1) * limit + index)).padStart(2, '0')}
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 border border-gray-100 shadow-sm flex items-center justify-center">
                      {category.image ? (
                        <img
                          src={category.image}
                          alt={category.name}
                          className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500"
                        />
                      ) : (
                        <ImageIconLucide className="w-5 h-5 text-gray-300" />
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="py-4">
                    <span className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {category.name}
                    </span>
                  </TableCell>
                  <TableCell className="py-4">
                    <span className="text-gray-600 font-medium">
                      {category.parent?.name || 'N/A'}
                    </span>
                  </TableCell>
                  <TableCell className="py-4 hidden md:table-cell">
                    <span className="text-gray-500 font-medium">
                      {category.createdAt
                        ? format(new Date(category.createdAt), 'MMM dd, yyyy')
                        : 'N/A'}
                    </span>
                  </TableCell>
                  <TableCell className="py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Switch
                        checked={category.isActive}
                        disabled={isToggling && togglingId === category.id}
                        onCheckedChange={() => onToggle(category.id)}
                        className="data-[state=checked]:bg-gray-900"
                      />
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider ${
                          category.isActive ? 'text-green-600' : 'text-gray-400'
                        }`}
                      >
                        {category.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="py-4 text-right px-6">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          className="h-10 w-10 p-0 rounded-xl hover:bg-white hover:shadow-md transition-all"
                        >
                          <MoreHorizontal className="h-5 w-5 text-gray-500" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="rounded-2xl border-0 shadow-xl bg-white/95 backdrop-blur-xl p-2 min-w-40"
                      >
                        <DropdownMenuLabel className="text-gray-400 text-xs font-bold uppercase tracking-widest px-3 py-2">
                          Options
                        </DropdownMenuLabel>
                        <DropdownMenuItem
                          onClick={() => onEdit(category.id)}
                          className="rounded-xl px-3 py-2.5 font-bold text-gray-700 focus:bg-blue-50 focus:text-blue-600 cursor-pointer"
                        >
                          <Edit2 className="mr-2 h-4 w-4" />
                          Edit details
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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
