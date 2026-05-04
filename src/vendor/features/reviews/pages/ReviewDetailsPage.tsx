import { useParams, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import {
  getVendorReviewById,
  updateReviewStatus,
  deleteReview,
  type Review,
} from '../api/review.api'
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
import { format } from 'date-fns'
import { toast } from 'sonner'

export default function ReviewDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const {
    data: reviewData,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ['vendor-review', id],
    queryFn: () => getVendorReviewById(id!),
    enabled: !!id,
  })

  const review = reviewData?.data

  const handleUpdateStatus = async (status: Review['status']) => {
    try {
      await updateReviewStatus(review!.id, status)
      toast.success(`Review ${status.toLowerCase()} successfully`)
      refetch()
    } catch {
      toast.error('Failed to update status')
    }
  }

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await deleteReview(review!.id)
        toast.success('Review deleted')
        navigate('/vendor/reviews')
      } catch {
        toast.error('Failed to delete review')
      }
    }
  }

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
        <h2 className="text-2xl font-black text-gray-900 uppercase">Review Not Found</h2>
        <Button onClick={() => navigate('/vendor/reviews')}>Back to list</Button>
      </div>
    )
  }

  const getStatusBadge = (status: Review['status']) => {
    switch (status) {
      case 'APPROVED':
        return 'bg-green-50 text-green-700 border-green-200'
      case 'PENDING':
        return 'bg-orange-50 text-orange-700 border-orange-200 animate-pulse'
      case 'REJECTED':
        return 'bg-red-50 text-red-700 border-red-200'
      default:
        return 'bg-gray-100'
    }
  }

  return (
    <div className="max-w-6xl mx-auto pb-20 px-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => navigate('/vendor/reviews')}
            className="h-12 w-12 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all group"
          >
            <ChevronLeft className="w-5 h-5 stroke-3 group-hover:-translate-x-1 transition-transform" />
          </Button>
          <div>
            <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
              <ShieldCheck size={12} className="text-blue-500" />
              <span>Review Detail Inspector</span>
            </div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight leading-none uppercase">
              Full Feedback
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Badge
            className={`${getStatusBadge(review.status)} px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border-2 shadow-sm`}
          >
            {review.status}
          </Badge>
          <Button
            variant="ghost"
            onClick={handleDelete}
            className="rounded-xl font-black text-[10px] uppercase tracking-widest text-red-500 hover:text-red-700 hover:bg-red-50 h-10 px-4 border border-transparent hover:border-red-100"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        <div className="xl:col-span-3 space-y-8">
          <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-10 space-y-10">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  <span>Product Rating</span>
                </div>
                <div className="flex items-center gap-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={32}
                      className={
                        star <= review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-100'
                      }
                    />
                  ))}
                  <span className="ml-4 text-5xl font-black text-gray-900 tracking-tighter">
                    {review.rating}.0
                  </span>
                </div>
              </div>

              <div className="space-y-6 relative">
                <div className="flex items-center gap-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  <MessageSquareQuote size={14} className="text-blue-500" />
                  <span>Customer Comment</span>
                </div>
                <div className="relative">
                  <MessageSquareQuote className="absolute -left-12 -top-12 w-24 h-24 text-gray-50 -rotate-12 pointer-events-none" />
                  <p className="text-2xl md:text-3xl font-bold text-gray-800 leading-tight relative z-10 italic tracking-tight">
                    "{review.comment}"
                  </p>
                </div>
              </div>

              <div className="h-px bg-gray-50" />

              {review.status === 'PENDING' && (
                <div className="flex flex-col md:flex-row gap-4 pt-4">
                  <Button
                    onClick={() => handleUpdateStatus('APPROVED')}
                    className="flex-1 h-16 bg-slate-900 hover:bg-black text-white rounded-2xl font-black text-xs uppercase tracking-widest transition-all active:scale-95 group"
                  >
                    <CheckCircle2 className="w-5 h-5 mr-2 text-green-400" />
                    Approve Feedback
                    <ArrowRight className="ml-2 w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
                  </Button>
                  <Button
                    onClick={() => handleUpdateStatus('REJECTED')}
                    variant="outline"
                    className="flex-1 h-16 bg-white border-2 border-gray-100 hover:border-orange-200 hover:bg-orange-50 text-orange-600 rounded-2xl font-black text-xs uppercase tracking-widest transition-all"
                  >
                    <XCircle className="w-5 h-5 mr-3" />
                    Reject Review
                  </Button>
                </div>
              )}
            </div>

            <div className="bg-gray-50/50 px-10 py-8 border-t border-gray-100 flex flex-wrap items-center gap-10">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white rounded-xl shadow-sm border border-gray-100">
                  <Calendar size={16} className="text-gray-400" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">
                    Received On
                  </p>
                  <p className="text-sm font-black text-gray-900">
                    {format(new Date(review.createdAt), 'MMMM dd, yyyy')}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-emerald-600">
                <div className="p-3 bg-white rounded-xl shadow-sm border border-emerald-100">
                  <ShieldCheck size={16} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">
                    Status
                  </p>
                  <p className="text-sm font-black uppercase tracking-widest">Verified Purchase</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
            <div className="flex items-center gap-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">
              <User size={14} />
              <span>Customer Info</span>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <Avatar className="h-24 w-24 border-4 border-white shadow-xl">
                <AvatarImage src={review.userAvatar} />
                <AvatarFallback className="bg-gray-100 text-gray-400 text-2xl font-bold">
                  {review.userName.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-xl font-black text-gray-900 tracking-tight leading-none uppercase">
                  {review.userName}
                </h3>
                <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest mt-2 px-3 py-1 bg-blue-50 rounded-lg inline-block">
                  Registered Buyer
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6 group">
            <div className="flex items-center gap-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">
              <Package size={14} />
              <span>Product Info</span>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-extrabold text-gray-900 leading-tight group-hover:text-blue-600 transition-colors uppercase tracking-tight">
                {review.productName}
              </h3>
              <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl border border-gray-100 w-fit">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  Ref:
                </span>
                <span className="text-[10px] font-black text-gray-900 uppercase tracking-widest">
                  {review.productId}
                </span>
              </div>
              <Button
                variant="outline"
                className="w-full h-12 rounded-xl font-black text-[10px] uppercase tracking-widest border-gray-200 hover:bg-gray-50 hover:text-blue-600 transition-all active:scale-95 mt-2"
              >
                Inspect Product
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
