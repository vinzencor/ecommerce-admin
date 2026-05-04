import { useCallback, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { X } from 'lucide-react'

import VendorSidebar from './VendorSidebar'
import VendorHeader from './VendorHeader'

export default function VendorLayout() {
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
    <div className="flex h-screen bg-[#EFEEEE] overflow-hidden tracking-tight">
      {/* Desktop Sidebar */}
      {isDesktopSidebarOpen && (
        <div className="hidden md:block shrink-0 h-full animate-in slide-in-from-left duration-300">
          <VendorSidebar />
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
          <div className="relative w-64 h-full bg-[#EFEEEE] shadow-2xl animate-in slide-in-from-left duration-300">
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-4 right-4 p-1 text-gray-400 hover:text-gray-900"
            >
              <X size={20} />
            </button>
            <VendorSidebar />
          </div>
        </div>
      )}

      <div className="flex-1 relative overflow-hidden">
        <div className="relative h-full p-2">
          <div className="h-full rounded-2xl bg-white shadow-xl border border-slate-200 flex flex-col overflow-hidden">
            <VendorHeader toggleSidebar={toggleSidebar} />

            <main className="flex-1 overflow-y-auto p-4 md:p-6 custom-scrollbar bg-white">
              <Outlet />
            </main>
          </div>
        </div>
      </div>
    </div>
  )
}
