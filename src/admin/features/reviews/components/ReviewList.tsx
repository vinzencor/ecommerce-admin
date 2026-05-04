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
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { MoreHorizontal, Eye, CheckCircle2, XCircle, Trash2, Star } from 'lucide-react'
import { type Review } from '../api/review.api'
import { format } from 'date-fns'
import TableSkeleton, { type SkeletonColumn } from '@/admin/components/shared/TableSkeleton'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

interface ReviewListProps {
  reviews: Review[] | undefined
  isLoading: boolean
  onView: (review: Review) => void
  onUpdateStatus: (id: string, status: Review['status']) => void
  onDelete: (id: string) => void
  page: number
  limit: number
  totalCount: number
}

export default function ReviewList({
  reviews,
  isLoading,
  onView,
  onUpdateStatus,
  onDelete,
  page,
  limit,
  totalCount,
}: ReviewListProps) {
  const reviewColumns: SkeletonColumn[] = [
    { label: 'SL', type: 'number', headClassName: 'w-16 pl-6' },
    { label: 'User', type: 'text' },
    { label: 'Product', type: 'text' },
    { label: 'Review', type: 'text' },
    { label: 'Rating', type: 'number', headClassName: 'text-center', cellClassName: 'text-center' },
    { label: 'Status', type: 'badge' },
    { label: 'Date', type: 'text' },
    { label: 'Action', type: 'action', headClassName: 'w-16 pr-6' },
  ]

  const getStatusBadge = (status: Review['status']) => {
    switch (status) {
      case 'APPROVED':
        return (
          <Badge className="bg-green-50 text-green-700 border-green-200 font-bold text-[10px] uppercase">
            Approved
          </Badge>
        )
      case 'PENDING':
        return (
          <Badge className="bg-orange-50 text-orange-700 border-orange-200 animate-pulse font-bold text-[10px] uppercase">
            Pending
          </Badge>
        )
      case 'REJECTED':
        return (
          <Badge className="bg-red-50 text-red-700 border-red-200 font-bold text-[10px] uppercase">
            Rejected
          </Badge>
        )
      default:
        return <Badge className="font-bold text-[10px] uppercase">{status}</Badge>
    }
  }

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={14}
            className={star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="hover:bg-transparent border-gray-100">
            <TableHead className="w-16 font-bold text-gray-600 pl-6">SL</TableHead>
            <TableHead className="w-64 font-bold text-gray-600">User</TableHead>
            <TableHead className="w-52 font-bold text-gray-600">Product</TableHead>
            <TableHead className="font-bold text-gray-600">Review</TableHead>
            <TableHead className="w-32 font-bold text-gray-600 text-center">Rating</TableHead>
            <TableHead className="w-32 font-bold text-gray-600">Status</TableHead>
            <TableHead className="w-32 font-bold text-gray-600">Date</TableHead>
            <TableHead className="w-16 text-right font-bold text-gray-600 pr-6">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableSkeleton columns={reviewColumns} rows={7} />
          ) : reviews && reviews.length > 0 ? (
            reviews.map((review, idx) => (
              <TableRow
                key={review.id}
                className="border-gray-50 hover:bg-gray-50/50 transition-colors group"
              >
                <TableCell className="font-medium text-gray-400 pl-6">
                  {String(totalCount - ((page - 1) * limit + idx)).padStart(2, '0')}
                </TableCell>
                <TableCell className="py-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border-2 border-white shadow-sm transition-transform group-hover:scale-110">
                      <AvatarImage src={review.userAvatar} />
                      <AvatarFallback className="bg-gray-100 text-gray-600 font-bold">
                        {review.userName.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-bold text-gray-900">{review.userName}</span>
                  </div>
                </TableCell>
                <TableCell className="py-4 font-bold text-gray-600">{review.productName}</TableCell>
                <TableCell className="py-4">
                  <p className="text-sm text-gray-500 line-clamp-2 max-w-sm italic">
                    "{review.comment}"
                  </p>
                </TableCell>
                <TableCell className="py-4 text-center">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-xs font-black text-gray-900">{review.rating}.0</span>
                    {renderStars(review.rating)}
                  </div>
                </TableCell>
                <TableCell className="py-4">{getStatusBadge(review.status)}</TableCell>
                <TableCell className="py-4 text-xs text-gray-400 font-bold uppercase tracking-wider">
                  {format(new Date(review.createdAt), 'MMM dd, yyyy')}
                </TableCell>
                <TableCell className="py-4 text-right pr-6">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className="h-8 w-8 p-0 hover:bg-white hover:shadow-sm rounded-full"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="end"
                      className="w-52 rounded-xl p-2 shadow-xl border-gray-100"
                    >
                      <DropdownMenuItem
                        onClick={() => onView(review)}
                        className="flex items-center gap-2 rounded-lg py-2.5 cursor-pointer font-bold"
                      >
                        <Eye className="w-4 h-4 text-blue-500" />
                        <span>View Details</span>
                      </DropdownMenuItem>
                      {review.status !== 'APPROVED' && (
                        <DropdownMenuItem
                          onClick={() => onUpdateStatus(review.id, 'APPROVED')}
                          className="flex items-center gap-2 rounded-lg py-2.5 cursor-pointer font-bold"
                        >
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          <span>Approve Review</span>
                        </DropdownMenuItem>
                      )}
                      {review.status !== 'REJECTED' && (
                        <DropdownMenuItem
                          onClick={() => onUpdateStatus(review.id, 'REJECTED')}
                          className="flex items-center gap-2 rounded-lg py-2.5 cursor-pointer font-bold"
                        >
                          <XCircle className="w-4 h-4 text-orange-500" />
                          <span>Reject Review</span>
                        </DropdownMenuItem>
                      )}
                      <div className="h-px bg-gray-100 my-1" />
                      <DropdownMenuItem
                        onClick={() => onDelete(review.id)}
                        className="flex items-center gap-2 rounded-lg py-2.5 cursor-pointer font-bold text-red-600 focus:text-red-700 focus:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Delete Permanent</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={8} className="h-48 text-center">
                <div className="flex flex-col items-center justify-center space-y-3 opacity-40">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center">
                    <Star className="w-8 h-8 text-gray-400" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xl font-bold text-gray-900">No reviews found</p>
                    <p className="text-sm font-medium text-gray-500 max-w-xs mx-auto">
                      Adjust your filters to see more results
                    </p>
                  </div>
                </div>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
