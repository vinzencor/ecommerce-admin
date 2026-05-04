import { User, Mail, Phone, MapPin } from 'lucide-react'
import type { VendorProfile } from '../../api/profile.api'

interface ProfileDetailsProps {
  vendor: VendorProfile
}

export default function ProfileDetails({ vendor }: ProfileDetailsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 flex-1 w-full lg:w-auto mt-4">
      <div className="space-y-2 group">
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
          Store Owner
        </p>
        <div className="flex items-center gap-3 text-gray-900 font-bold text-xl">
          <div className="p-2 bg-gray-50 rounded-xl text-gray-400 group-hover:bg-gray-900 group-hover:text-white transition-all">
            <User size={18} />
          </div>
          <span>{vendor.ownerName || vendor.name || 'Anonymous User'}</span>
        </div>
      </div>
      <div className="space-y-2 group">
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
          Business Email
        </p>
        <div className="flex items-center gap-3 text-gray-900 font-bold text-xl">
          <div className="p-2 bg-gray-50 rounded-xl text-gray-400 group-hover:bg-gray-900 group-hover:text-white transition-all">
            <Mail size={18} />
          </div>
          <span className="break-all">{vendor.email}</span>
        </div>
      </div>
      <div className="space-y-2 group">
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
          Contact Number
        </p>
        <div className="flex items-center gap-3 text-gray-900 font-bold text-xl">
          <div className="p-2 bg-gray-50 rounded-xl text-gray-400 group-hover:bg-gray-900 group-hover:text-white transition-all">
            <Phone size={18} />
          </div>
          <span>{vendor.phone || 'N/A'}</span>
        </div>
      </div>
      <div className="space-y-2 group">
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
          Business Location
        </p>
        <div className="flex items-center gap-3 text-gray-900 font-bold text-xl">
          <div className="p-2 bg-gray-50 rounded-xl text-gray-400 group-hover:bg-gray-900 group-hover:text-white transition-all">
            <MapPin size={18} />
          </div>
          <span className="text-lg leading-[1.3]">{vendor.address || 'Global/Online'}</span>
        </div>
      </div>
    </div>
  )
}
