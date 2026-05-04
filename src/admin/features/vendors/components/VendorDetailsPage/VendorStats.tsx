import { TrendingUp, ShoppingBag, Star, DollarSign } from 'lucide-react'

interface VendorStatsProps {
  stats: {
    totalSales: string
    totalProducts: number
    avgRating: number
    totalCommission: string
  }
}

export default function VendorStats({ stats }: VendorStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group flex items-center gap-5">
        <div className="p-4 bg-green-50 text-green-600 rounded-2xl group-hover:scale-110 transition-transform shadow-sm">
          <TrendingUp size={24} />
        </div>
        <div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
            Lifetime Revenue
          </p>
          <h3 className="text-2xl font-black text-gray-900 tracking-tight">{stats.totalSales}</h3>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group flex items-center gap-5">
        <div className="p-4 bg-gray-100 text-gray-900 rounded-2xl group-hover:scale-110 transition-transform shadow-sm">
          <ShoppingBag size={24} />
        </div>
        <div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
            Active Products
          </p>
          <h3 className="text-2xl font-black text-gray-900 tracking-tight">
            {stats.totalProducts}
          </h3>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group flex items-center gap-5">
        <div className="p-4 bg-gray-100 text-gray-900 rounded-2xl group-hover:scale-110 transition-transform shadow-sm">
          <Star size={24} />
        </div>
        <div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
            Store Rating
          </p>
          <h3 className="text-2xl font-black text-gray-900 tracking-tight">
            {stats.avgRating} <span className="text-sm font-bold text-gray-400">/ 5.0</span>
          </h3>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group flex items-center gap-5">
        <div className="p-4 bg-gray-100 text-gray-900 rounded-2xl group-hover:scale-110 transition-transform shadow-sm">
          <DollarSign size={24} />
        </div>
        <div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
            Paid Commission
          </p>
          <h3 className="text-2xl font-black text-gray-900 tracking-tight">
            {stats.totalCommission}
          </h3>
        </div>
      </div>
    </div>
  )
}
