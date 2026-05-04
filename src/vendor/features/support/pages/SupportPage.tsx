import { useState, useMemo } from 'react'
import SupportHeader from '../components/SupportHeader'
import SupportStats from '../components/SupportStats'
import TicketList from '../components/TicketList'
import CreateTicketModal from '../components/CreateTicketModal'
import { useVendorTickets } from '../hooks/useSupport'

export default function SupportPage() {
  const { data: ticketsData, isLoading } = useVendorTickets()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [page, setPage] = useState(1)
  const limit = 10

  const tickets = useMemo(() => {
    return Array.isArray(ticketsData?.data) ? ticketsData.data : []
  }, [ticketsData])

  const totalCount = tickets.length

  const paginatedTickets = useMemo(() => {
    return tickets.slice((page - 1) * limit, page * limit)
  }, [tickets, page, limit])

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-700 pb-20 px-8">
      <SupportHeader onNewTicket={() => setIsModalOpen(true)} />

      <SupportStats tickets={tickets} isLoading={isLoading} />

      <div className="space-y-6">
        <TicketList
          tickets={paginatedTickets}
          isLoading={isLoading}
          page={page}
          limit={limit}
          totalCount={totalCount}
        />

        {totalCount > limit && (
          <div className="flex items-center justify-between px-2 text-gray-400">
            <p className="text-[10px] font-black uppercase tracking-widest leading-none">
              Showing {(page - 1) * limit + 1} to {Math.min(page * limit, totalCount)} of{' '}
              {totalCount} tickets
            </p>
            <div className="flex gap-2">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="px-4 py-2 bg-white border border-gray-100 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-50 disabled:opacity-50 transition-all"
              >
                Prev
              </button>
              <button
                disabled={page * limit >= totalCount}
                onClick={() => setPage((p) => p + 1)}
                className="px-4 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-black disabled:opacity-50 transition-all"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      <CreateTicketModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}
