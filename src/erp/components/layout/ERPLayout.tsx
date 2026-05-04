import { Outlet } from 'react-router-dom'
import ERPSidebar from './ERPSidebar'
import { useState } from 'react'
import { cn } from '@/lib/utils'

export default function ERPLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50/50 flex font-sans">
      {/* Sidebar */}
      <ERPSidebar isCollapsed={isCollapsed} onToggle={() => setIsCollapsed(!isCollapsed)} />

      {/* Main Content Area */}
      <main
        className={cn(
          'flex-1 transition-all duration-300 ease-in-out',
          isCollapsed ? 'ml-20' : 'ml-64'
        )}
      >
        <div className="p-4 md:p-8 lg:p-10">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
