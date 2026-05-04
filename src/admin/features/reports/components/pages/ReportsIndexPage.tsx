import { useNavigate } from 'react-router-dom'
import { TrendingUp, Users, ShoppingBag, Store, Tag, Package, ArrowRight } from 'lucide-react'

const reportCards = [
  {
    id: 'sales',
    title: 'Sales & Revenue',
    description: 'Track overall sales performance, revenue trends, and category distribution.',
    icon: TrendingUp,
    color: 'blue',
  },
  {
    id: 'orders',
    title: 'Order Status',
    description: 'Monitor order fulfillment, processing times, and pending transactions.',
    icon: Package,
    color: 'indigo',
  },
  {
    id: 'users',
    title: 'User Growth',
    description: 'Analyze new customer acquisition, retention rates, and audience scale.',
    icon: Users,
    color: 'green',
  },
  {
    id: 'products',
    title: 'Product Performance',
    description: 'Identify top-selling items, revenue drivers, and current stock levels.',
    icon: ShoppingBag,
    color: 'amber',
  },
  {
    id: 'vendors',
    title: 'Vendor Analytics',
    description: 'Evaluate seller performance, commission tracking, and payout totals.',
    icon: Store,
    color: 'purple',
  },
  {
    id: 'coupons',
    title: 'Coupons Impact',
    description: 'Measure the effectiveness of promotional campaigns and discount usage.',
    icon: Tag,
    color: 'rose',
  },
]

export default function ReportsIndexPage() {
  const navigate = useNavigate()

  return (
    <div className="space-y-8 pb-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-1">Business Reports</h1>
        <p className="text-gray-500 font-medium mb-6">
          Advanced modules for deep analytical dives into your store's data.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {reportCards.map((card) => {
          const Icon = card.icon
          return (
            <div
              key={card.id}
              onClick={() => navigate(`/admin/reports/${card.id}`)}
              className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all cursor-pointer group hover:-translate-y-1 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-transparent group-hover:bg-blue-600 transition-colors" />
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`p-3 bg-${card.color}-50 text-${card.color}-600 rounded-xl group-hover:bg-${card.color}-100 transition-colors`}
                >
                  <Icon size={24} />
                </div>
                <div className="w-8 h-8 rounded-full bg-gray-50 text-gray-400 flex items-center justify-center group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                  <ArrowRight size={16} />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{card.title}</h3>
              <p className="text-sm text-gray-500 font-medium leading-relaxed">
                {card.description}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
