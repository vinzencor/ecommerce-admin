import { useState, useMemo } from 'react'
import ReturnHeader from '../components/ReturnListPage/ReturnHeader'
import ReturnFilter from '../components/ReturnListPage/ReturnFilter'
import ReturnList from '../components/ReturnListPage/ReturnList'
import ReturnPagination from '../components/ReturnListPage/ReturnPagination'
import { useReturns } from '../hooks/useReturns'
import { Loader2 } from 'lucide-react'

export default function ReturnListPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [page, setPage] = useState(1)
  const limit = 10

  const { data, isLoading } = useReturns()

  const formattedReturns = useMemo(() => {
    if (!data?.data) return []
    return data.data.map((item: any) => ({
      id: item.id,
      orderId: item.order?.orderNumber || 'N/A',
      customerName: item.order?.user?.name || 'Unknown',
      returnDate: new Date(item.createdAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }),
      status: item.status,
      reason: item.reason,
      type: item.type,
    }))
  }, [data])

  const filteredReturns = useMemo(() => {
    return formattedReturns.filter((item: any) => {
      const matchesSearch =
        item.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.customerName.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus =
        statusFilter === 'all' || item.status.toLowerCase() === statusFilter.toLowerCase()

      return matchesSearch && matchesStatus
    })
  }, [formattedReturns, searchTerm, statusFilter])

  const handleReset = () => {
    setSearchTerm('')
    setStatusFilter('all')
    setPage(1)
  }

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="animate-spin text-neutral-300" size={48} />
        <p className="text-neutral-500 font-bold uppercase tracking-widest animate-pulse">Fetching Requests...</p>
      </div>
    )
  }

  const totalCount = filteredReturns.length
  const totalPages = Math.ceil(totalCount / limit)
  const paginatedReturns = filteredReturns.slice((page - 1) * limit, page * limit)

  return (
    <div className="mx-auto min-h-screen animate-in fade-in duration-500 pb-10">
      <ReturnHeader totalReturns={totalCount} />

      <ReturnFilter
        searchTerm={searchTerm}
        setSearchTerm={(val) => {
          setSearchTerm(val)
          setPage(1)
        }}
        statusFilter={statusFilter}
        setStatusFilter={(val) => {
          setStatusFilter(val)
          setPage(1)
        }}
        onReset={handleReset}
      />

      <ReturnList
        returns={paginatedReturns}
        page={page}
        limit={limit}
        totalCount={totalCount}
      />

      {totalPages > 1 && (
        <ReturnPagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
          className="mt-6"
        />
      )}
    </div>
  )
}
