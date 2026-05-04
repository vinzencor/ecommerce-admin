import { Card, CardContent } from '@/components/ui/card'
import { Star, MessageSquare, Clock, CheckCircle2 } from 'lucide-react'
import { type ReviewStats } from '../api/review.api'

interface ReviewStatsProps {
  stats: ReviewStats | undefined
  isLoading: boolean
}

export default function ReviewStatsCards({ stats, isLoading }: ReviewStatsProps) {
  const cards = [
    {
      title: 'Total Reviews',
      value: stats?.totalReviews || 0,
      icon: MessageSquare,
      color: 'bg-blue-500',
      textColor: 'text-blue-600',
    },
    {
      title: 'Pending Approval',
      value: stats?.pendingApprovals || 0,
      icon: Clock,
      color: 'bg-orange-500',
      textColor: 'text-orange-600',
      isPulse: true,
    },
    {
      title: 'Approved Reviews',
      value: stats?.approvedReviews || 0,
      icon: CheckCircle2,
      color: 'bg-green-500',
      textColor: 'text-green-600',
    },
    {
      title: 'Average Rating',
      value: stats?.averageRating?.toFixed(1) || '0.0',
      icon: Star,
      color: 'bg-yellow-500',
      textColor: 'text-yellow-600',
    },
  ]

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-24 bg-gray-100 rounded-3xl animate-pulse" />
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map((card, index) => (
        <Card
          key={index}
          className="border-gray-100 shadow-sm rounded-3xl overflow-hidden hover:shadow-md transition-shadow"
        >
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-gray-500 mb-1">{card.title}</p>
                <h3 className="text-2xl font-extrabold text-gray-900">{card.value}</h3>
              </div>
              <div
                className={`p-3 rounded-2xl ${card.color} ${card.isPulse ? 'animate-pulse' : ''}`}
              >
                <card.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
