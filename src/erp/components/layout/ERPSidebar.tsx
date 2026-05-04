import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Receipt,
  Wallet,
  PieChart,
  ArrowLeftRight,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Building2,
  BaggageClaim,
  WalletCards,
  Undo2,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/erp/finance' },
  { icon: ArrowLeftRight, label: 'Ledger', path: '/erp/ledger' },
  { icon: Receipt, label: 'Expenses', path: '/erp/expenses' },
  { icon: PieChart, label: 'Reports', path: '/erp/reports' },
  { icon: Wallet, label: 'Commissions', path: '/erp/commissions' },
  { icon: BaggageClaim, label: 'OMS', path: '/erp/orders' },
  { icon: WalletCards, label: 'Wallets', path: '/erp/wallets' },
  { icon: Undo2, label: 'Refunds', path: '/erp/refunds' },
]

interface ERPSidebarProps {
  isCollapsed: boolean
  onToggle: () => void
}

export default function ERPSidebar({ isCollapsed, onToggle }: ERPSidebarProps) {
  const location = useLocation()

  return (
    <aside
      className={cn(
        'fixed top-0 left-0 z-40 h-screen transition-all duration-300 ease-in-out border-r border-slate-200 bg-white flex flex-col',
        isCollapsed ? 'w-20' : 'w-64'
      )}
    >
      {/* Header / Logo */}
      <div className="h-20 flex items-center px-6 border-b border-slate-50">
        <div className="flex items-center gap-3">
          <Building2 className="text-slate-900 shrink-0" size={24} strokeWidth={2.5} />
          {!isCollapsed && (
            <div className="animate-in fade-in duration-500">
              <h1 className="text-sm font-black text-slate-900 tracking-tighter uppercase">
                Finance <span className="text-indigo-600">ERP</span>
              </h1>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 py-6 space-y-1 overflow-y-auto overflow-x-hidden">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'group relative flex items-center gap-4 px-6 py-3 transition-colors duration-200',
                isActive
                  ? 'bg-slate-50 text-indigo-600'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              )}
            >
              <item.icon
                size={20}
                className={cn(
                  'shrink-0 transition-transform duration-200',
                  isActive ? 'scale-110' : 'group-hover:scale-110'
                )}
                strokeWidth={isActive ? 2.5 : 2}
              />
              {!isCollapsed && (
                <span className="text-[13px] font-bold tracking-tight whitespace-nowrap animate-in fade-in duration-300">
                  {item.label}
                </span>
              )}
              {isActive && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-600 rounded-r-full" />
              )}
            </Link>
          )
        })}
      </div>

      {/* Footer / Toggle */}
      <div className="p-4 border-t border-slate-50 space-y-1">
        <button
          onClick={onToggle}
          className="w-full h-10 flex items-center gap-4 px-3 rounded-xl text-slate-400 hover:bg-slate-50 hover:text-slate-900 transition-all duration-300"
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          {!isCollapsed && (
            <span className="text-[11px] font-black uppercase tracking-widest">Collapse</span>
          )}
        </button>

        <Link
          to="/admin/dashboard"
          className="flex items-center gap-4 px-3 py-3 rounded-xl text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-all duration-300"
        >
          <LogOut size={18} className="shrink-0 rotate-180" />
          {!isCollapsed && (
            <span className="text-[13px] font-bold tracking-tight">Return to Admin</span>
          )}
        </Link>
      </div>
    </aside>
  )
}
