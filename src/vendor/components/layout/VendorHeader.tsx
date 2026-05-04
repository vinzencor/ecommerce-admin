import { Menu, Calendar, User, ExternalLink } from 'lucide-react'
import { format } from 'date-fns'
import { Link } from 'react-router-dom'
import { useVendorAuthStore } from '@/vendor/features/auth/store/auth.store'

interface VendorHeaderProps {
  toggleSidebar: () => void
}

export default function VendorHeader({ toggleSidebar }: VendorHeaderProps) {
  const user = useVendorAuthStore((state) => state.user)
  const currentDate = format(new Date(), 'EEEE, MMMM do, yyyy')

  return (
    <header className="h-20 flex items-center justify-between px-8 bg-white/80 backdrop-blur-xl border-b border-slate-100">
      {/* Left */}
      <div className="flex items-center gap-8">
        <button
          className="p-2 mr-2 text-slate-400 hover:text-black hover:bg-slate-50 rounded-xl transition-all"
          onClick={toggleSidebar}
        >
          <Menu size={22} />
        </button>

        <div className="hidden lg:flex items-center gap-3 text-slate-400 bg-slate-50 px-4 py-2 rounded-2xl border border-slate-100">
          <Calendar size={16} className="text-slate-600" />
          <span className="text-xs font-bold tracking-tight">{currentDate}</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        {/* Quick Actions */}
        <button className="hidden md:flex items-center gap-2 px-4 py-2 text-slate-600 font-bold text-xs hover:bg-slate-100 rounded-xl transition-all border border-slate-200">
          <ExternalLink size={14} />
          View Live Store
        </button>

        <Link
          to="/vendor/profile"
          className="flex items-center gap-4 pl-6 border-l border-slate-100 group hover:opacity-80 transition-all"
        >
          <div className="flex flex-col items-end leading-tight">
            <p className="text-sm font-black text-slate-900 tracking-tight group-hover:text-black">
              {user?.name || 'Store Owner'}
            </p>
            <div className="flex items-center gap-1.5 mt-1">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-[10px] tracking-widest font-black text-slate-400 uppercase">
                Active Session
              </p>
            </div>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-black flex items-center justify-center text-white shadow-lg shadow-black/10 border-2 border-white ring-1 ring-slate-100 group-hover:scale-105 transition-transform">
            <User size={20} strokeWidth={2.5} />
          </div>
        </Link>
      </div>
    </header>
  )
}
