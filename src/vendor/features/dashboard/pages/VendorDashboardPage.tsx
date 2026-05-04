import { TrendingUp, ShoppingBag, Wallet, Package, ChevronRight, ArrowUpRight } from 'lucide-react'

export default function VendorDashboardPage() {
  const stats = [
    {
      label: 'Total Revenue',
      value: '₹4,52,231',
      change: '+12.5%',
      icon: Wallet,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    },
    {
      label: 'Net Sales',
      value: '₹12,430',
      change: '+5.2%',
      icon: TrendingUp,
      color: 'bg-slate-50 text-slate-600 border-slate-100',
    },
    {
      label: 'Pending Orders',
      value: '24',
      change: '-2',
      icon: ShoppingBag,
      color: 'bg-orange-50 text-orange-600 border-orange-100',
    },
    {
      label: 'Active Products',
      value: '142',
      change: '+12',
      icon: Package,
      color: 'bg-zinc-50 text-zinc-600 border-zinc-100',
    },
  ]

  const recentOrders = [
    {
      id: '#ORD-7832',
      customer: 'Rahul Sharma',
      date: 'Oct 12, 2023',
      amount: '₹1,299',
      status: 'Processing',
    },
    {
      id: '#ORD-7831',
      customer: 'Anjali Gupta',
      date: 'Oct 12, 2023',
      amount: '₹3,450',
      status: 'Shipped',
    },
    {
      id: '#ORD-7830',
      customer: 'Vikram Singh',
      date: 'Oct 11, 2023',
      amount: '₹899',
      status: 'Delivered',
    },
    {
      id: '#ORD-7829',
      customer: 'Priya Das',
      date: 'Oct 11, 2023',
      amount: '₹12,200',
      status: 'Processing',
    },
    {
      id: '#ORD-7828',
      customer: 'Amit Kumar',
      date: 'Oct 10, 2023',
      amount: '₹550',
      status: 'Cancelled',
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Processing':
        return 'bg-slate-100 text-slate-700'
      case 'Shipped':
        return 'bg-orange-100 text-orange-700'
      case 'Delivered':
        return 'bg-emerald-100 text-emerald-700'
      case 'Cancelled':
        return 'bg-rose-100 text-rose-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gray-900 rounded-2xl shadow-lg shadow-gray-200">
            <TrendingUp className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Store Dashboard</h1>
            <p className="text-gray-500 font-medium">
              Monitor your store's performance and recent activity
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="h-12 px-6 bg-gray-900 hover:bg-black text-white font-bold rounded-xl shadow-lg shadow-gray-200 transition-all active:scale-[0.98]">
            Export Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group"
          >
            <div className="flex items-start justify-between">
              <div className={`p-3 rounded-2xl border ${stat.color}`}>
                <stat.icon size={20} />
              </div>
              <div className="flex items-center gap-1 text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                <ArrowUpRight size={12} />
                {stat.change}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                {stat.label}
              </p>
              <h3 className="text-2xl font-black text-slate-900 mt-1 tracking-tight">
                {stat.value}
              </h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders Table */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex items-center justify-between">
            <h3 className="font-black text-slate-900 uppercase tracking-tight text-sm">
              Recent Orders
            </h3>
            <button className="text-xs font-black text-slate-900 hover:opacity-70 flex items-center gap-1 uppercase tracking-widest">
              View All <ChevronRight size={14} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-6 py-3 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Order ID
                  </th>
                  <th className="px-6 py-3 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap font-black text-slate-900">
                      {order.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-slate-600 font-medium">
                      {order.customer}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-slate-400 text-xs font-bold">
                      {order.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-black text-slate-900">
                      {order.amount}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${getStatusColor(order.status)}`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Store Health / Tips Card */}
        <div className="space-y-6">
          <div className="bg-slate-900 p-8 rounded-3xl text-white shadow-2xl shadow-slate-200 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110" />
            <h3 className="text-xl font-black tracking-tight relative z-10">Grow your store!</h3>
            <p className="text-slate-400 text-xs mt-3 leading-relaxed font-medium relative z-10">
              Vendors who update their inventory weekly see a 30% increase in sales. Try adding new
              products today.
            </p>
            <button className="mt-6 w-full py-3 bg-white text-slate-900 rounded-2xl text-xs font-black hover:bg-slate-100 transition-all relative z-10 uppercase tracking-widest">
              Add New Product
            </button>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-4">Stock Alerts</h3>
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 bg-red-50/50 rounded-xl border border-red-50"
                >
                  <div className="w-10 h-10 rounded-lg bg-white border border-red-100 flex items-center justify-center shrink-0">
                    <Package size={18} className="text-red-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-gray-900 truncate">
                      Wireless Headphones Gen 2
                    </p>
                    <p className="text-[10px] text-red-600 font-medium">Only 2 units left</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-4 w-full py-2 text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors">
              View All Alerts
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
