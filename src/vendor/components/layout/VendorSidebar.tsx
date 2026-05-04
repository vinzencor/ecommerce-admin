import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { ChevronUp, LogOut, Loader2 } from 'lucide-react'

import logo from '@/assets/logo.png'
import { vendorMenuItems } from '@/constants/vendorMenuItems'
import { useVendorLogout } from '@/vendor/features/auth/hooks/useAuth'

export default function VendorSidebar() {
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({})
  const { mutate: logout, isPending: isLoggingOut } = useVendorLogout()

  const toggleMenu = (name: string) => {
    setOpenMenus((prev) => ({
      ...prev,
      [name]: !prev[name],
    }))
  }

  const linkBase =
    'flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all duration-200'
  const inactive = 'text-slate-500 hover:bg-slate-50 hover:text-black'
  const active = 'bg-slate-100 text-black font-semibold shadow-sm shadow-slate-200/50'

  interface MenuItem {
    name: string
    icon: React.ElementType
    path?: string
    children?: MenuItem[]
  }

  const filteredMenuItems = vendorMenuItems as MenuItem[]

  return (
    <aside className="h-screen w-64 bg-white border-r border-slate-100 flex flex-col">
      <div className="flex flex-col gap-4 px-6 pt-8 pb-6 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-black flex items-center justify-center overflow-hidden shadow-lg shadow-black/10">
            <img
              src={logo}
              alt="Codeedex Logo"
              className="w-full h-full object-cover brightness-0 invert"
            />
          </div>
          <div className="flex flex-col">
            <h1 className="text-slate-900 text-lg font-black tracking-tight leading-none uppercase">
              Codeedex
            </h1>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
              Sellers Hub
            </span>
          </div>
        </div>

        {/* Store Status Badge */}
        <div className="flex items-center gap-2 px-3 py-2 bg-emerald-50 border border-emerald-100 rounded-xl">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">
            Live Store
          </span>
        </div>
      </div>

      <div className="px-4 flex-1 overflow-y-auto custom-scrollbar">
        <nav className="space-y-1.5 pb-6 mt-2">
          {filteredMenuItems.map((item) => {
            const Icon = item.icon

            if (item.children) {
              return (
                <div key={item.name}>
                  <button
                    onClick={() => toggleMenu(item.name)}
                    className={`${linkBase} ${inactive} w-full justify-between group`}
                    type="button"
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={18} className="transition-colors group-hover:text-black" />
                      {item.name}
                    </span>

                    <ChevronUp
                      size={16}
                      className={`transition-transform duration-300 ${
                        openMenus[item.name] ? '' : 'rotate-180'
                      }`}
                    />
                  </button>

                  {openMenus[item.name] && (
                    <div className="ml-5 mt-1 space-y-1 border-l-2 border-slate-100 pl-4 animate-in slide-in-from-left-2 duration-200">
                      {item.children.map((child: MenuItem) => {
                        const ChildIcon = child.icon
                        return (
                          <NavLink
                            key={child.name}
                            to={child.path || ''}
                            className={({ isActive }) =>
                              `${linkBase} ${isActive ? active : inactive} py-2! px-3!`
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

      <div className="px-4 py-6 mt-auto shrink-0 border-t border-slate-50 flex flex-col gap-2">
        <button
          onClick={() => logout()}
          disabled={isLoggingOut}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all text-rose-500 hover:bg-rose-50 font-bold w-full"
        >
          {isLoggingOut ? (
            <Loader2 size={18} className="animate-spin text-rose-500" />
          ) : (
            <LogOut size={18} />
          )}
          Logout
        </button>
      </div>
    </aside>
  )
}
