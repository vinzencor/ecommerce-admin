import { Menu, Calendar, User } from 'lucide-react'
import { format } from 'date-fns'
import { useMemo } from 'react'
import { useAuthStore } from '@/admin/features/auth/store/auth.store'

interface HeaderProps {
  toggleSidebar: () => void
}

export default function Header({ toggleSidebar }: HeaderProps) {
  const admin = useAuthStore((state) => state.user)
  const currentDate = useMemo(() => format(new Date(), 'EEEE, MMMM do, yyyy'), [])

  return (
    <header className="h-16 flex items-center justify-between px-6 bg-white/80 backdrop-blur border-b border-black/5">
      {/* Left */}
      <div className="flex items-center gap-6">
        <button
          className="text-gray-600 hover:text-black transition-colors"
          onClick={toggleSidebar}
        >
          <Menu size={22} />
        </button>

        <div className="hidden md:flex items-center gap-2 text-gray-500">
          <Calendar size={16} />
          <span className="text-sm font-medium">{currentDate}</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 pl-3 border-l border-black/10">
          <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
            <User size={20} />
          </div>
          <div className="flex flex-col items-start leading-tight">
            <p className="text-sm font-semibold text-gray-900">{admin?.name || 'Admin'}</p>
            <p className="text-[10px] tracking-wider font-bold text-gray-400 uppercase">
              Dashboard
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
