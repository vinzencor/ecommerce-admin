import { Plus, LifeBuoy } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface SupportHeaderProps {
  onNewTicket: () => void
}

export default function SupportHeader({ onNewTicket }: SupportHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-gray-900 rounded-2xl shadow-lg shadow-gray-200">
          <LifeBuoy className="text-white" size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Support</h1>
          <p className="text-gray-500 font-medium">Get help and manage your support tickets</p>
        </div>
      </div>

      <Button
        onClick={onNewTicket}
        className="h-12 px-6 bg-gray-900 hover:bg-black text-white font-bold rounded-xl shadow-lg shadow-gray-200 transition-all active:scale-[0.98]"
      >
        <Plus size={18} className="mr-2" />
        Create New Ticket
      </Button>
    </div>
  )
}
