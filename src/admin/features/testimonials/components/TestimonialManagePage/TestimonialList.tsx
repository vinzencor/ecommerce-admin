import { Star, MoreHorizontal, Trash2, Edit2, MessageSquare } from 'lucide-react'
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
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { format } from 'date-fns'
import type { Testimonial } from '../../api/testimonials.api'
import TestimonialListSkeleton from './TestimonialListSkeleton'

interface TestimonialListProps {
  testimonials: Testimonial[]
  isLoading: boolean
  onToggleStatus: (id: string, status: 'active' | 'inactive') => void
  onDelete: (id: string) => void
  onEdit: (id: string) => void
  page: number
  limit: number
  totalCount: number
}

const columns = [
  { label: 'SL', key: 'sl', headClassName: 'w-16 pl-6' },
  { label: 'Author', key: 'author' },
  { label: 'Message', key: 'message' },
  { label: 'Rating', key: 'rating' },
  { label: 'Date', key: 'date' },
  { label: 'Status', key: 'status', headClassName: 'text-center' },
  { label: '', key: 'actions', headClassName: 'w-16 text-right pr-6' },
]

export default function TestimonialList({
  testimonials,
  isLoading,
  onToggleStatus,
  onDelete,
  onEdit,
  page,
  limit,
  totalCount,
}: TestimonialListProps) {
  if (isLoading) {
    return <TestimonialListSkeleton />
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="border-gray-100 hover:bg-transparent">
            {columns.map((col) => (
              <TableHead
                key={col.key}
                className={`font-bold text-gray-600 h-12 ${col.headClassName}`}
              >
                {col.label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {!testimonials || testimonials.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="h-48 text-center text-gray-500 font-medium">
                <div className="flex flex-col items-center justify-center space-y-3">
                  <MessageSquare className="w-12 h-12 text-gray-100" />
                  <p>No testimonials found.</p>
                </div>
              </TableCell>
            </TableRow>
          ) : (
            testimonials.map((testimonial, index) => (
              <TableRow
                key={testimonial.id}
                className="border-gray-50 hover:bg-gray-50/50 transition-colors group"
              >
                <TableCell className="py-4 pl-6 font-medium text-gray-500">
                  {String(totalCount - ((page - 1) * limit + index)).padStart(2, '0')}
                </TableCell>
                <TableCell className="py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gray-100 overflow-hidden shrink-0 border-2 border-white shadow-sm ring-1 ring-gray-100">
                      {testimonial.avatar ? (
                        <img
                          src={
                            (typeof testimonial.avatar === 'string'
                              ? testimonial.avatar
                              : URL.createObjectURL(testimonial.avatar as Blob)) as string
                          }
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold bg-gray-50 text-xs">
                          {testimonial.name.substring(0, 2).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <span className="font-bold text-gray-900 truncate max-w-[150px]">
                      {testimonial.name}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="py-4 max-w-xs">
                  <p className="text-sm text-gray-600 font-medium line-clamp-2 italic">
                    "{testimonial.message}"
                  </p>
                </TableCell>
                <TableCell className="py-4">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={
                          i < testimonial.rating
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-gray-200 fill-gray-200'
                        }
                      />
                    ))}
                  </div>
                </TableCell>
                <TableCell className="py-4 font-bold text-gray-500 text-xs text-nowrap">
                  {format(new Date(testimonial.createdAt), 'MMM dd, yyyy')}
                </TableCell>
                <TableCell className="py-4 text-center">
                  <Switch
                    checked={testimonial.status === 'active'}
                    onCheckedChange={(checked) =>
                      onToggleStatus(testimonial.id, checked ? 'active' : 'inactive')
                    }
                    className="data-[state=checked]:bg-green-500"
                  />
                </TableCell>
                <TableCell className="py-4 text-right pr-6">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className="h-8 w-8 p-0 border-none hover:bg-gray-100 rounded-lg"
                      >
                        <MoreHorizontal className="h-4 w-4 text-gray-400" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="end"
                      className="rounded-xl border-gray-100 shadow-xl p-1.5 min-w-[140px]"
                    >
                      <DropdownMenuItem
                        onClick={() => onEdit(testimonial.id)}
                        className="rounded-lg font-bold text-sm h-10 px-3 flex items-center gap-2 cursor-pointer hover:bg-gray-50"
                      >
                        <Edit2 size={16} className="text-gray-400" />
                        Edit details
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => onDelete(testimonial.id)}
                        className="rounded-lg font-bold text-sm h-10 px-3 flex items-center gap-2 cursor-pointer text-red-600 hover:bg-red-50 focus:text-red-600 focus:bg-red-50"
                      >
                        <Trash2 size={16} />
                        Delete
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
  )
}
