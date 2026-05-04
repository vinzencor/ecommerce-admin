import { UserRoundSearch } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { VendorProfile } from '../../api/profile.api'

interface ProfileOverviewProps {
  vendor: VendorProfile
}

export default function ProfileOverview({ vendor }: ProfileOverviewProps) {
  return (
    <div className="flex flex-col items-center lg:items-start text-center lg:text-left shrink-0">
      <div className="relative group">
        <div className="w-28 h-28 rounded-[2.5rem] bg-white border border-gray-100 flex items-center justify-center text-gray-900 mb-6 shadow-sm ring-4 ring-gray-50 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 overflow-hidden">
          {vendor.businessLogo ? (
            <img
              src={vendor.businessLogo}
              alt="Logo"
              className="w-full h-full object-cover p-2 mix-blend-multiply"
            />
          ) : (
            <UserRoundSearch size={48} className="text-gray-900" />
          )}
        </div>
      </div>
      <h2 className="text-3xl font-black text-gray-900 mb-2 tracking-tight">
        {vendor.storeName || vendor.BusinessName || 'Store Name'}
      </h2>
      <div className="flex flex-col items-center lg:items-start gap-3">
        <Badge
          variant="outline"
          className="text-[10px] font-black uppercase tracking-[0.2em] border-gray-200 text-gray-500 bg-gray-50/50 px-3 py-1 rounded-lg"
        >
          {vendor.category || 'Professional Vendor'}
        </Badge>
        <Badge
          variant="secondary"
          className={`
            px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-sm
            ${
              vendor.status === 'APPROVED' || vendor.status === 'active'
                ? 'bg-green-50 text-green-600 border-green-100'
                : vendor.status === 'REJECTED' || vendor.status === 'suspended'
                  ? 'bg-red-50 text-red-600 border-red-100'
                  : 'bg-amber-50 text-amber-600 border-amber-100'
            }
          `}
        >
          {vendor.status}
        </Badge>
      </div>
    </div>
  )
}
