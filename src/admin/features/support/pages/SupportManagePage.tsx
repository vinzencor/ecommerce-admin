import { useState } from 'react'
import { useSupportTickets } from '../hooks/useSupport'
import { Loader2 } from 'lucide-react'
import SupportHeader from '../components/SupportManagePage/SupportHeader'
import SupportList from '../components/SupportManagePage/SupportList'
import SupportPagination from '../components/SupportManagePage/SupportPagination'

export default function SupportManagePage() {
  const { data: response, isLoading } = useSupportTickets()
  const [page, setPage] = useState(1)
  const limit = 10

  if (isLoading) {
    return (
      <div className="h-96 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
      </div>
    )
  }

  const tickets = response?.data || []
  const totalCount = tickets.length
  const totalPages = Math.ceil(totalCount / limit)
  const paginatedTickets = tickets.slice((page - 1) * limit, page * limit)

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20">
      <SupportHeader />
      <SupportList tickets={paginatedTickets} page={page} limit={limit} totalCount={totalCount} />

      {totalPages > 1 && (
        <SupportPagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      )}
    </div>
  )
}
