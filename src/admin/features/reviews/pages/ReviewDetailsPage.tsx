import { useParams, useNavigate } from 'react-router-dom'
import { useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Star,
  Trash2,
  CheckCircle2,
  XCircle,
  Calendar,
  Package,
  MessageSquareQuote,
  ChevronLeft,
  User,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react'
import { useReviews, useUpdateReviewStatus, useDeleteReview } from '../hooks/useReviews'
import { type Review } from '../api/review.api'
import { format } from 'date-fns'

export default function ReviewDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: reviewsData, isLoading } = useReviews()
  const updateStatusMutation = useUpdateReviewStatus()
  const deleteMutation = useDeleteReview()

  const review = useMemo(() => {
    if (reviewsData?.data && id) {
      return (reviewsData.data as Review[]).find((r) => r.id === id)
    }
    return null
  }, [reviewsData, id])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    )
  }

  if (!review) {
    return (
      <div className="flex flex-col items-center justify-center h-96 space-y-4">
        <div className="p-6 bg-red-50 rounded-full text-red-500">
          <XCircle size={48} />
        </div>
        <h2 className="text-2xl font-black text-gray-900">Review Not Found</h2>
        <Button
          variant="outline"
          onClick={() => navigate('/admin/reviews')}
          className="rounded-2xl font-black uppercase tracking-widest text-xs h-12 px-8"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back to list
        </Button>
      </div>
    )
  }

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={28}
            className={star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-100'}
          />
        ))}
        <span className="ml-4 text-4xl font-black text-gray-900 tracking-tighter">{rating}.0</span>
      </div>
    )
  }

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return { label: 'Approved', color: 'bg-green-50 text-green-700 border-green-200' }
      case 'PENDING':
        return {
          label: 'Pending Approval',
          color: 'bg-orange-50 text-orange-700 border-orange-200 animate-pulse',
        }
      case 'REJECTED':
        return { label: 'Rejected', color: 'bg-red-50 text-red-700 border-red-200' }
      default:
        return { label: status, color: 'bg-gray-100' }
    }
  }

  const statusInfo = getStatusInfo(review.status)

  const handleUpdateStatus = (newStatus: string) => {
    updateStatusMutation.mutate(
      { id: review.id, status: newStatus as Review['status'] },
      {
        onSuccess: () => {
          // Since we are using useMemo based on reviewsData,
          // we should invalidate the query to get fresh data
          // but for the demo UI we can't easily update the memo'd value without refresh
        },
      }
    )
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to permanently delete this review?')) {
      deleteMutation.mutate(review.id, {
        onSuccess: () => navigate('/admin/reviews'),
      })
    }
  }

  return (
    <div className="max-w-6xl mx-auto pb-20 px-6 md:px-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Navigation Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => navigate('/admin/reviews')}
            className="h-12 w-12 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all group"
          >
            <ChevronLeft className="w-5 h-5 stroke-3 group-hover:-translate-x-1 transition-transform" />
          </Button>
          <div>
            <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-0.5">
              <ShieldCheck size={12} className="text-blue-500" />
              <span>Review Inspector</span>
            </div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Review Details</h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Badge
            className={`${statusInfo.color} px-4 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider border-2 shadow-sm`}
          >
            {statusInfo.label}
          </Badge>
          <Button
            variant="ghost"
            onClick={handleDelete}
            className="rounded-xl font-bold text-[10px] uppercase tracking-wider text-red-500 hover:text-red-600 hover:bg-red-50 h-10 px-4 border border-transparent hover:border-red-100"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Main Review Content */}
        <div className="xl:col-span-3 space-y-6">
          <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-8 md:p-10 space-y-8">
              {/* Rating Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  <span>Rating</span>
                </div>
                {renderStars(review.rating)}
              </div>

              {/* Comment Section */}
              <div className="space-y-6 relative">
                <div className="flex items-center gap-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  <MessageSquareQuote size={14} className="text-blue-500" />
                  <span>Comment</span>
                </div>
                <div className="relative">
                  <MessageSquareQuote className="absolute -left-8 -top-8 w-20 h-20 text-gray-50 -rotate-12 pointer-events-none" />
                  <p className="text-2xl md:text-3xl font-bold text-gray-800 leading-tight relative z-10 italic tracking-tight">
                    "{review.comment}"
                  </p>
                </div>
              </div>

              <div className="h-px bg-gray-50" />

              {/* Action Area */}
              {review.status === 'PENDING' && (
                <div className="flex flex-col md:flex-row gap-4">
                  <Button
                    onClick={() => handleUpdateStatus('APPROVED')}
                    disabled={updateStatusMutation.isPending}
                    className="flex-1 h-14 bg-gray-900 hover:bg-black text-white rounded-2xl font-bold text-xs uppercase tracking-widest transition-all active:scale-95 group"
                  >
                    <CheckCircle2 className="w-4 h-4 mr-2 text-green-400" />
                    Approve
                    <ArrowRight className="ml-2 w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </Button>
                  <Button
                    onClick={() => handleUpdateStatus('REJECTED')}
                    disabled={updateStatusMutation.isPending}
                    variant="outline"
                    className="flex-1 h-14 bg-white border-2 border-gray-100 hover:border-orange-200 hover:bg-orange-50 text-orange-600 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all active:scale-95"
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Reject
                  </Button>
                </div>
              )}
            </div>

            {/* Metadata Footer */}
            <div className="bg-gray-50/50 px-8 py-6 border-t border-gray-100 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg shadow-sm border border-gray-100">
                  <Calendar size={12} className="text-gray-400" />
                </div>
                <div>
                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest leading-none mb-0.5">
                    Date
                  </p>
                  <p className="text-sm font-bold text-gray-900">
                    {format(new Date(review.createdAt), 'MMM dd, yyyy')}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg shadow-sm border border-gray-100">
                  <ShieldCheck size={12} className="text-green-500" />
                </div>
                <div>
                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest leading-none mb-0.5">
                    Status
                  </p>
                  <p className="text-sm font-bold text-gray-900">Verified</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Context */}
        <div className="space-y-6">
          {/* Customer Card */}
          <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm space-y-4">
            <div className="flex items-center gap-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">
              <User size={14} className="text-gray-400" />
              <span>Customer</span>
            </div>
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16 border-2 border-white shadow-md">
                <AvatarImage src={review.userAvatar} />
                <AvatarFallback className="bg-gray-100 text-gray-600 font-bold">
                  {review.userName.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-lg font-bold text-gray-900 leading-tight">{review.userName}</h3>
                <p className="text-[10px] text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded-lg inline-block uppercase mt-1">
                  Customer
                </p>
              </div>
            </div>
          </div>

          {/* Product Card - Simplified (Removed Black) */}
          <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm space-y-4 group">
            <div className="flex items-center gap-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">
              <Package size={14} className="text-gray-400" />
              <span>Product</span>
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-bold leading-tight tracking-tight text-gray-900 group-hover:text-blue-600 transition-colors">
                {review.productName}
              </h3>
              <div className="flex items-center gap-2 bg-gray-50 px-3 py-1 rounded-lg border border-gray-100 w-fit">
                <span className="text-[9px] font-black uppercase tracking-widest text-gray-400">
                  REF:
                </span>
                <span className="text-[9px] font-bold text-gray-600">{review.productId}</span>
              </div>
            </div>
            <Button
              variant="outline"
              className="w-full h-11 rounded-xl border-gray-200 hover:bg-gray-50 text-gray-900 font-bold text-[10px] uppercase tracking-widest mt-2"
            >
              View Product
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
