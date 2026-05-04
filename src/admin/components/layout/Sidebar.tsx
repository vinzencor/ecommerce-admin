import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { ChevronUp, LogOut, Loader2 } from 'lucide-react'

import logo from '@/assets/logo.png'
import { menuItems } from '../../../constants/menuItems'
import { useLogout } from '@/admin/features/auth/hooks/useAuth'

export default function Sidebar() {
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({})
  const { mutate: logout, isPending: isLoggingOut } = useLogout()

  const toggleMenu = (name: string) => {
    setOpenMenus((prev) => ({
      ...prev,
      [name]: !prev[name],
    }))
  }

  const linkBase = 'flex items-center gap-3 px-4 py-3 rounded-md text-sm transition-all'
  const inactive = 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
  const active = 'bg-gray-100 text-gray-900 border-l-4 border-gray-900 font-medium'

  interface MenuItem {
    name: string
    icon: React.ElementType
    path?: string
    permission?: string
    children?: MenuItem[]
  }

  const filteredMenuItems = menuItems as MenuItem[]

  return (
    <aside className="h-screen w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="flex items-center gap-3 px-6 py-6 shrink-0">
        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden border border-gray-200">
          <img src={logo} alt="Codeedex Logo" className="w-full h-full object-cover" />
        </div>
        <h1 className="text-gray-900 text-xl font-bold tracking-tight">Codeedex</h1>
      </div>

      <div className="px-4 flex-1 overflow-y-auto custom-scrollbar">
        <p className="text-xs text-gray-500 mb-3 uppercase tracking-wider font-bold">Main Menu</p>

        <nav className="space-y-1 pb-4">
          {filteredMenuItems.map((item) => {
            const Icon = item.icon

            if (item.children) {
              return (
                <div key={item.name}>
                  <button
                    onClick={() => toggleMenu(item.name)}
                    className={`${linkBase} ${inactive} w-full justify-between`}
                    type="button"
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={18} />
                      {item.name}
                    </span>

                    <span className="bg-gray-100 text-gray-600 p-1.5 rounded-md">
                      <ChevronUp
                        size={16}
                        className={`transition-transform ${
                          openMenus[item.name] ? '' : 'rotate-180'
                        }`}
                      />
                    </span>
                  </button>

                  {openMenus[item.name] && (
                    <div className="ml-4 mt-1 space-y-1 border-l border-gray-100 pl-3">
                      {item.children.map((child: MenuItem) => {
                        const ChildIcon = child.icon
                        return (
                          <NavLink
                            key={child.name}
                            to={child.path || ''}
                            className={({ isActive }) =>
                              `${linkBase} ${isActive ? active : inactive}`
                            }
                          >
                            <ChildIcon size={16} />
                            {child.name}
                          </NavLink>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            }

            return (
              <NavLink
                key={item.name}
                to={item.path || ''}
                end
                className={({ isActive }) => `${linkBase} ${isActive ? active : inactive}`}
              >
                <Icon size={18} />
                {item.name}
              </NavLink>
            )
          })}
        </nav>
      </div>

      <div className="px-4 py-4 mt-auto shrink-0 border-t border-gray-100 flex flex-col gap-2">
        <button
          onClick={() => logout()}
          disabled={isLoggingOut}
          className="flex items-center gap-3 px-4 py-3 rounded-md text-sm transition-all text-red-500 hover:bg-red-50 font-medium w-full"
        >
          {isLoggingOut ? (
            <Loader2 size={18} className="animate-spin text-red-500" />
          ) : (
            <LogOut size={18} />
          )}
          Logout
        </button>
        <div className="flex items-center gap-3 px-4 py-2 text-gray-400 text-[10px] font-bold tracking-wider uppercase">
          v1.0.0
        </div>
      </div>
    </aside>
  )
}
