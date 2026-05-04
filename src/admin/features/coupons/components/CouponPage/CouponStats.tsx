import { Card, CardContent } from '@/components/ui/card'
import { Ticket, Percent, Banknote, ShieldCheck } from 'lucide-react'

interface CouponStatsProps {
  couponsCount: number
  activeCount: number
  totalUsed: number
  isLoading: boolean
}

export default function CouponStats({
  couponsCount,
  activeCount,
  totalUsed,
  isLoading,
}: CouponStatsProps) {
  const cards = [
    {
      title: 'Total Coupons',
      value: couponsCount,
      icon: Ticket,
      color: 'bg-blue-500',
    },
    {
      title: 'Active Coupons',
      value: activeCount,
      icon: ShieldCheck,
      color: 'bg-green-500',
    },
    {
      title: 'Total Redemptions',
      value: totalUsed,
      icon: Banknote,
      color: 'bg-purple-500',
    },
    {
      title: 'Average Discount',
      value: '25%', // Placeholder
      icon: Percent,
      color: 'bg-orange-500',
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
              <div className={`p-3 rounded-2xl ${card.color}`}>
                <card.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
