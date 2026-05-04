import { Users, Gift, Clock, CheckCircle2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const DUMMY_STATS = [
  {
    label: 'Total Referrals',
    value: '1,284',
    icon: Users,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    label: 'Successful Referrals',
    value: '856',
    icon: CheckCircle2,
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
  {
    label: 'Pending Rewards',
    value: '₹12,500',
    icon: Clock,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
  },
  {
    label: 'Total Rewards Paid',
    value: '₹4,25,000',
    icon: Gift,
    color: 'text-purple-600',
    bg: 'bg-purple-50',
  },
]

export default function ReferralStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {DUMMY_STATS.map((stat, index) => (
        <Card key={index} className="border-0 shadow-sm rounded-2xl overflow-hidden">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 mb-1">{stat.label}</p>
                <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
              </div>
              <div className={`p-3 rounded-xl ${stat.bg}`}>
                <stat.icon className={stat.color} size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
