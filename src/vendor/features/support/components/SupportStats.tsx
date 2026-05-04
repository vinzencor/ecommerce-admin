import { Ticket, Clock, CheckCircle2 } from 'lucide-react'
import type { SupportTicket } from '../api/support.api'

interface SupportStatsProps {
  tickets: SupportTicket[]
  isLoading: boolean
}

export default function SupportStats({ tickets, isLoading }: SupportStatsProps) {
  const stats = {
    total: tickets.length,
    active: tickets.filter((t) => t.status === 'Open' || t.status === 'In Progress').length,
    solved: tickets.filter((t) => t.status === 'Resolved').length,
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-pulse">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-24 bg-gray-50 rounded-2xl" />
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all group">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
            <Ticket size={24} />
          </div>
          <div>
            <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest leading-none mb-1">
              Total Support
            </p>
            <p className="text-2xl font-black text-gray-900 tracking-tight">{stats.total}</p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all group">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-all">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest leading-none mb-1">
              Pending Support
            </p>
            <p className="text-2xl font-black text-gray-900 tracking-tight">{stats.active}</p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all group">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white transition-all">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest leading-none mb-1">
              Solved Support
            </p>
            <p className="text-2xl font-black text-gray-900 tracking-tight">{stats.solved}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
