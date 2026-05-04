import { useState } from 'react'
import PayoutHeader from '../components/PayoutHeader'
import PayoutFilter from '../components/PayoutFilter'
import PayoutList from '../components/PayoutList'
import PayoutPagination from '../components/PayoutPagination'
import { useAllPayouts } from '../hooks/usePayout'
import { Loader2 } from 'lucide-react'

export default function PaymentListPage() {
  const { data: response, isLoading } = useAllPayouts()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [page, setPage] = useState(1)
  const limit = 5

  if (isLoading) {
    return (
      <div className="h-96 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
      </div>
    )
  }

  const payouts = response?.data || []

  const filteredPayouts = payouts.filter((item: any) => {
    const matchesSearch =
      (item.transactionId || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.vendor?.BusinessName || '').toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus =
      statusFilter === 'all' || item.status.toLowerCase() === statusFilter.toLowerCase()

    return matchesSearch && matchesStatus
  })

  const handleReset = () => {
    setSearchTerm('')
    setStatusFilter('all')
    setPage(1)
  }

  return (
    <div className="mx-auto min-h-screen animate-in fade-in duration-500 pb-10">
      <PayoutHeader totalPayouts={filteredPayouts.length} />

      <PayoutFilter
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

      {(() => {
        const totalCount = filteredPayouts.length
        const totalPages = Math.ceil(totalCount / limit)
        const paginatedPayouts = filteredPayouts.slice((page - 1) * limit, page * limit)

        return (
          <>
            <PayoutList
              payouts={paginatedPayouts}
              page={page}
              limit={limit}
              totalCount={totalCount}
            />

            {totalPages > 1 && (
              <PayoutPagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
                className="mt-6"
              />
            )}
          </>
        )
      })()}
    </div>
  )
}
