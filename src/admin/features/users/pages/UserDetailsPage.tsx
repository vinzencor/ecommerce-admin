import { useParams, useNavigate } from 'react-router-dom'
import { ChevronLeft, MoreHorizontal, UserCheck, ShieldAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import UserOverview from '../components/UserDetails/UserOverview'
import UserActivityTabs from '../components/UserDetails/UserActivityTabs'

// Dummy User Data
const DUMMY_USER = {
  id: 'a7ad046e-2fd0-44ac-9ef6-b006d6ac31eb',
  name: 'Alex Rivera',
  email: 'alex.rivera@example.com',
  role: 'customer',
  status: 'active' as const,
  joinedAt: 'Jan 10, 2024',
  phone: '+1 (555) 0123',
  address: '123 Tech Lane, Silicon Valley, CA 94025',
  totalSpent: '$2,450.00',
  totalOrders: 12,
  walletBalance: '$125.50',
  avgOrderValue: '$204.16',
  points: 1250,
  level: 'Platinum',
}

export default function UserDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  // In a real app, you would fetch user by id
  console.log('Fetching data for user:', id)
  const user = DUMMY_USER

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/admin/users')}
            className="rounded-xl border border-gray-100 hover:bg-white hover:shadow-sm"
          >
            <ChevronLeft size={20} />
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">User Details</h1>
            <p className="text-gray-500 font-medium tracking-tight">
              MANAGE INDIVIDUAL CUSTOMER PROFILE AND ACTIVITY
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="h-11 rounded-xl border-gray-200 bg-white font-bold text-gray-600"
          >
            Edit Profile
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="h-11 w-11 rounded-xl border-gray-200 bg-white"
              >
                <MoreHorizontal size={20} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 rounded-xl p-2">
              <DropdownMenuLabel className="text-xs text-gray-400 font-bold uppercase py-2">
                Administrative Actions
              </DropdownMenuLabel>
              <DropdownMenuItem className="rounded-lg font-medium cursor-pointer text-amber-600 focus:bg-amber-50 focus:text-amber-600">
                <UserCheck size={16} className="mr-2" />
                Reset Password
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="rounded-lg font-medium cursor-pointer text-red-600 focus:bg-red-50 focus:text-red-600">
                <ShieldAlert size={16} className="mr-2" />
                Block Customer Account
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Profile Overview */}
      <UserOverview user={user} />

      {/* Activity Tabs */}
      <UserActivityTabs />
    </div>
  )
}
