import { useState } from 'react'
import { Wallet, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import PayoutStats from '../components/PayoutListPage/PayoutStats'
import PayoutFilter from '../components/PayoutListPage/PayoutFilter'
import PayoutList from '../components/PayoutListPage/PayoutList'
import Pagination from '@/vendor/components/shared/Pagination'
import { usePayouts } from '../hooks/useFinancial'
import { useDebounce } from '@/hooks/useDebounce'

export default function PayoutListPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [page, setPage] = useState(1)
  const limit = 10

  const debouncedSearch = useDebounce(searchTerm, 500)

  const { data, isLoading } = usePayouts(page, limit, debouncedSearch, statusFilter)
  const payouts = data?.data?.payouts || []
  const pagination = data?.data?.pagination

  const handleReset = () => {
    setSearchTerm('')
    setStatusFilter('all')
    setPage(1)
  }

  return (
    <div className="mx-auto min-h-screen animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gray-900 rounded-2xl shadow-lg shadow-gray-200">
            <Wallet className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Financial</h1>
            <p className="text-gray-500 font-medium">Manage your earnings and payout history</p>
          </div>
        </div>

        <Button
          variant="outline"
          className="h-12 px-6 rounded-xl border-gray-200 font-bold hover:bg-gray-50 transition-all active:scale-[0.98]"
        >
          <Download className="w-5 h-5 mr-2 text-gray-500" />
          Export Statement
        </Button>
      </div>

      {/* Stats Section */}
      <PayoutStats />

      {/* Filter Section */}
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

      {/* List Section */}
      {isLoading ? (
        <div className="h-64 flex items-center justify-center bg-white rounded-3xl border border-gray-100 shadow-sm">
          <p className="text-gray-400 font-bold animate-pulse uppercase tracking-widest text-xs">
            Loading transaction data...
          </p>
        </div>
      ) : (
        <>
          <PayoutList
            payouts={payouts}
            page={page}
            limit={limit}
            totalCount={pagination?.total || 0}
          />

          {pagination && pagination.total > limit && (
            <Pagination
              currentPage={page}
              totalPages={Math.ceil(pagination.total / limit)}
              onPageChange={setPage}
              className="mt-6 font-bold"
            />
          )}
        </>
      )}
    </div>
  )
}
