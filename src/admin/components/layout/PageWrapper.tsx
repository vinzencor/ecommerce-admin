import { useCallback, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { X } from 'lucide-react'

import Sidebar from './Sidebar'
import Header from './Header'

const PageWrapper = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isDesktopSidebarOpen, setIsDesktopSidebarOpen] = useState(true)

  const toggleSidebar = useCallback(() => {
    if (window.innerWidth < 768) {
      setIsMobileMenuOpen((prev) => !prev)
    } else {
      setIsDesktopSidebarOpen((prev) => !prev)
    }
  }, [])

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Desktop Sidebar */}
      {isDesktopSidebarOpen && (
        <div className="hidden md:block shrink-0 h-full animate-in slide-in-from-left duration-300">
          <Sidebar />
        </div>
      )}

      {/* Mobile Sidebar (Drawer) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Sidebar Content */}
          <div className="relative w-64 h-full bg-white shadow-2xl animate-in slide-in-from-left duration-300">
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-4 right-4 p-1 text-gray-400 hover:text-gray-900"
            >
              <X size={20} />
            </button>
            <Sidebar />
          </div>
        </div>
      )}

      <div className="flex-1 relative overflow-hidden">
        {/* Changed bg-linear-to-br to standard tailwind gradient if needed, or kept it if and only if it works in their config. 
            Tailwind v4 uses bg-linear-to-* check if it's supported. The user is using Tailwind v4. */}
        <div className="absolute inset-0 bg-linear-to-br from-blue-600/10 via-transparent to-transparent blur-3xl" />

        <div className="relative h-full p-2">
          <div className="h-full rounded-2xl bg-[#f7f7f5] shadow-xl flex flex-col overflow-hidden">
            <Header toggleSidebar={toggleSidebar} />

            <main className="flex-1 overflow-y-auto p-4 md:p-6">
              <Outlet />
            </main>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PageWrapper
