import { Star, MessageSquare, Clock, CheckCircle2 } from 'lucide-react'
import type { ReviewStats as IReviewStats } from '../../api/review.api'

interface ReviewStatsProps {
  stats?: IReviewStats
  isLoading: boolean
}

export default function ReviewStats({ stats, isLoading }: ReviewStatsProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 animate-pulse">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-24 bg-gray-50 rounded-2xl" />
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 group">
        <div className="flex items-center justify-between mb-4">
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
            <MessageSquare size={20} />
          </div>
        </div>
        <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest leading-none mb-1">
          Total Reviews
        </p>
        <p className="text-2xl font-black text-gray-900 tracking-tight">{stats?.totalReviews}</p>
      </div>

      <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 group">
        <div className="flex items-center justify-between mb-4">
          <div className="w-10 h-10 rounded-xl bg-yellow-50 flex items-center justify-center text-yellow-600 group-hover:bg-yellow-600 group-hover:text-white transition-all duration-300">
            <Star size={20} className="fill-current" />
          </div>
        </div>
        <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest leading-none mb-1">
          Avg Rating
        </p>
        <p className="text-2xl font-black text-gray-900 tracking-tight">
          {stats?.averageRating} <span className="text-xs text-gray-400 font-bold ml-1">/ 5.0</span>
        </p>
      </div>

      <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 group text-orange-600">
        <div className="flex items-center justify-between mb-4">
          <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-all duration-300">
            <Clock size={20} />
          </div>
        </div>
        <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest leading-none mb-1">
          Pending Approval
        </p>
        <p className="text-2xl font-black text-gray-900 tracking-tight">{stats?.pendingReviews}</p>
      </div>

      <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 group text-green-600">
        <div className="flex items-center justify-between mb-4">
          <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-all duration-300">
            <CheckCircle2 size={20} />
          </div>
        </div>
        <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest leading-none mb-1">
          Active Reviews
        </p>
        <p className="text-2xl font-black text-gray-900 tracking-tight">{stats?.activeReviews}</p>
      </div>
    </div>
  )
}
