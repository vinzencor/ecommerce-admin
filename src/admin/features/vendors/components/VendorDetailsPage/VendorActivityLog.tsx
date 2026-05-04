import { Clock, Activity, LogIn, LayoutGrid, PackageCheck, MessageSquare } from 'lucide-react'

// Dummy Vendor Activity Data
const DUMMY_ACTIVITIES = [
  {
    id: 1,
    action: 'Logged In',
    details: 'Logged in to Vendor Dashboard',
    timestamp: '5 mins ago',
    icon: LogIn,
    color: 'text-blue-500',
    bgColor: 'bg-blue-50',
  },
  {
    id: 2,
    action: 'Added New Product',
    details: 'Added "Smart Fitness Watch Series 5" to inventory',
    timestamp: '2 hours ago',
    icon: LayoutGrid,
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-50',
  },
  {
    id: 3,
    action: 'Processed Order',
    details: 'Marked Order #ORD-2024-089 as Shipped',
    timestamp: '4 hours ago',
    icon: PackageCheck,
    color: 'text-indigo-500',
    bgColor: 'bg-indigo-50',
  },
  {
    id: 4,
    action: 'Replied to Review',
    details: 'Responded to 5-star review on "Wireless Earbuds"',
    timestamp: '1 day ago',
    icon: MessageSquare,
    color: 'text-amber-500',
    bgColor: 'bg-amber-50',
  },
  {
    id: 5,
    action: 'Updated Inventory',
    details: 'Increased stock for "Bluetooth Speaker" by 50 units',
    timestamp: '2 days ago',
    icon: Activity,
    color: 'text-purple-500',
    bgColor: 'bg-purple-50',
  },
]

export default function VendorActivityLog() {
  return (
    <div className="space-y-6">
      {/* Time Spent Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-blue-50 flex items-center justify-center">
            <Clock className="text-blue-600" size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Total Time Spent</p>
            <p className="text-2xl font-bold text-gray-900">184h 30m</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-emerald-50 flex items-center justify-center">
            <Activity className="text-emerald-600" size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Active Sessions</p>
            <p className="text-2xl font-bold text-gray-900">342</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-indigo-50 flex items-center justify-center">
            <PackageCheck className="text-indigo-600" size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Actions Today</p>
            <p className="text-2xl font-bold text-gray-900">45</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-amber-50 flex items-center justify-center">
            <Clock className="text-amber-600" size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Last Active</p>
            <p className="text-lg font-bold text-gray-900 mt-1">5 mins ago</p>
          </div>
        </div>
      </div>

      {/* Activity Timeline */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Activity size={20} className="text-blue-500" />
          Recent Shop Activities
        </h3>

        <div className="relative pl-4 border-l-2 border-gray-100 space-y-8">
          {DUMMY_ACTIVITIES.map((activity) => {
            const Icon = activity.icon
            return (
              <div key={activity.id} className="relative">
                {/* Timeline Dot */}
                <div
                  className={`absolute -left-[27px] top-1 h-3 w-3 rounded-full border-2 border-white box-content ${activity.bgColor} ${activity.color.replace('text', 'bg')}`}
                />

                <div className="flex justify-between items-start mb-1">
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-lg ${activity.bgColor} ${activity.color}`}>
                      <Icon size={16} />
                    </div>
                    <span className="font-semibold text-gray-900">{activity.action}</span>
                  </div>
                  <span className="text-sm text-gray-400 font-medium">{activity.timestamp}</span>
                </div>
                <p className="text-gray-500 text-sm ml-10">{activity.details}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
