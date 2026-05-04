import { useState } from 'react'
import { useRefunds, useRefundActions } from '../hooks/useRefunds'
import RefundList from '../components/RefundManagePage/RefundList'
import RefundFilter from '../components/RefundManagePage/RefundFilter'
import RefundPagination from '../components/RefundManagePage/RefundPagination'
import type { RefundStatus } from '../api/refund.api'

export default function RefundManagePage() {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const limit = 10

  const { data, isLoading } = useRefunds(page, 10, search, status)
  const { updateStatus } = useRefundActions()

  const handleStatusUpdate = (id: string, newStatus: RefundStatus) => {
    updateStatus.mutate({ id, status: newStatus })
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-1 mb-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Refund Management</h1>
          <p className="text-gray-500 font-medium flex items-center gap-2">
            Manage and process customer refund requests
            <span className="h-1.5 w-1.5 rounded-full bg-gray-300" />
            <span className="text-gray-900">{data?.total ?? 0} Total</span>
          </p>
        </div>
      </div>

      {/* Filters */}
      <RefundFilter
        searchTerm={search}
        onSearchChange={(val) => {
          setSearch(val)
          setPage(1)
        }}
        statusFilter={status}
        onStatusChange={(val) => {
          setStatus(val)
          setPage(1)
        }}
      />

      {/* List */}
      <RefundList
        refunds={data?.refunds ?? []}
        isLoading={isLoading}
        onStatusUpdate={handleStatusUpdate}
        page={page}
        limit={limit}
        totalCount={data?.total ?? 0}
      />

      {!isLoading && (data?.total ?? 0) > limit && (
        <RefundPagination
          currentPage={page}
          totalPages={Math.ceil((data?.total ?? 0) / limit)}
          onPageChange={setPage}
          className="mt-8"
        />
      )}
    </div>
  )
}
