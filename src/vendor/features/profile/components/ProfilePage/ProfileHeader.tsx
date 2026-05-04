import { useNavigate } from 'react-router-dom'
import { Calendar, Edit, User } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { VendorProfile } from '../../api/profile.api'

interface ProfileHeaderProps {
  vendor: VendorProfile
}

export default function ProfileHeader({ vendor }: ProfileHeaderProps) {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-gray-900 rounded-2xl shadow-lg shadow-gray-200">
          <User className="text-white" size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">My Profile</h1>
          <div className="flex items-center gap-2">
            <Badge
              variant="secondary"
              className="bg-gray-100 text-gray-900 font-black rounded-lg px-3 py-1 text-[10px] tracking-widest"
            >
              ID: {vendor.id?.substring(0, 8).toUpperCase() || 'N/A'}
            </Badge>
            <span className="text-gray-300 font-bold text-sm">•</span>
            <span className="text-gray-500 font-bold text-xs uppercase tracking-widest flex items-center gap-1.5 opacity-60">
              <Calendar size={14} />
              Joined {vendor.joinedAt || 'Recently'}
            </span>
          </div>
        </div>
      </div>

      <Button
        variant="outline"
        className="h-12 px-8 bg-white border-gray-200 text-gray-700 hover:bg-gray-50 font-black rounded-2xl flex items-center gap-2 transition-all active:scale-95 shadow-sm"
        onClick={() => navigate('/vendor/profile/edit')}
      >
        <Edit size={20} />
        Edit Profile
      </Button>
    </div>
  )
}
