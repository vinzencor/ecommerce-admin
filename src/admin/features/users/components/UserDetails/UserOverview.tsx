import { Mail, Phone, MapPin, Calendar, Wallet, ShoppingBag, CreditCard } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

interface UserOverviewProps {
  user: {
    name: string
    email: string
    role: string
    status: 'active' | 'inactive' | 'blocked'
    joinedAt: string
    phone: string
    address: string
    totalSpent: string
    totalOrders: number
    walletBalance: string
  }
}

export default function UserOverview({ user }: UserOverviewProps) {
  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col lg:flex-row items-center lg:items-start gap-8">
        {/* Profile Section */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left shrink-0">
          <div className="w-24 h-24 rounded-full bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-lg ring-4 ring-blue-50">
            {user.name.charAt(0)}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">{user.name}</h2>
          <Badge
            variant="secondary"
            className={`
              px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-4
              ${
                user.status === 'active'
                  ? 'bg-green-50 text-green-600 border-green-100'
                  : user.status === 'blocked'
                    ? 'bg-red-50 text-red-600 border-red-100'
                    : 'bg-gray-50 text-gray-600 border-gray-100'
              }
            `}
          >
            {user.status}
          </Badge>
        </div>

        {/* Separator for LG screens */}
        <div className="hidden lg:block w-px h-32 bg-gray-100 self-center" />

        {/* Contact Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-12 gap-y-6 flex-1 w-full lg:w-auto">
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Email Address
            </p>
            <div className="flex items-center gap-2 text-gray-700 font-semibold italic">
              <Mail size={16} className="text-blue-500" />
              <span>{user.email}</span>
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Phone Number
            </p>
            <div className="flex items-center gap-2 text-gray-700 font-semibold italic">
              <Phone size={16} className="text-blue-500" />
              <span>{user.phone}</span>
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Delivery Address
            </p>
            <div className="flex items-center gap-2 text-gray-700 font-semibold italic">
              <MapPin size={16} className="text-blue-500" />
              <span className="line-clamp-1">{user.address}</span>
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Registration Date
            </p>
            <div className="flex items-center gap-2 text-gray-700 font-semibold italic">
              <Calendar size={16} className="text-blue-500" />
              <span>{user.joinedAt}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group flex items-center gap-5">
          <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl group-hover:scale-110 transition-transform shadow-sm">
            <CreditCard size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
              Total Lifetime Spend
            </p>
            <h3 className="text-2xl font-black text-gray-900 tracking-tight">{user.totalSpent}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group flex items-center gap-5">
          <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl group-hover:scale-110 transition-transform shadow-sm">
            <ShoppingBag size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
              Successful Orders
            </p>
            <h3 className="text-2xl font-black text-gray-900 tracking-tight">{user.totalOrders}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group flex items-center gap-5">
          <div className="p-4 bg-green-50 text-green-600 rounded-2xl group-hover:scale-110 transition-transform shadow-sm">
            <Wallet size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
              Current Wallet Balance
            </p>
            <h3 className="text-2xl font-black text-gray-900 tracking-tight">
              {user.walletBalance}
            </h3>
          </div>
        </div>
      </div>
    </div>
  )
}
