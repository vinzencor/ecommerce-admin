import { useState } from 'react'
import { useVendorCommissions } from '../hooks/useCommissions'
import CommissionList from '../components/CommissionList'
import CommissionFilter from '../components/CommissionFilter'
import CommissionPagination from '../components/CommissionPagination'
import EditCommissionModal from '../components/EditCommissionModal'
import AddCommissionModal from '../components/AddCommissionModal'
import { AlertCircle, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { VendorCommission } from '../api/commission.api'

export default function CommissionManagePage() {
  const [search, setSearch] = useState('')
  const [vendorFilter, setVendorFilter] = useState('all')
  const [page, setPage] = useState(1)
  const limit = 10
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [editingVendor, setEditingVendor] = useState<{
    id: string
    name: string
    currentPercentage: number
  } | null>(null)

  const { data, isLoading, error } = useVendorCommissions(search, vendorFilter)

  const handleEdit = (vendor: VendorCommission) => {
    setEditingVendor({
      id: vendor.vendorId,
      name: vendor.vendorName,
      currentPercentage: vendor.commissionPercentage,
    })
  }

  const handleReset = () => {
    setSearch('')
    setVendorFilter('all')
    setPage(1)
  }

  if (error) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center space-y-4">
        <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-500">
          <AlertCircle size={32} />
        </div>
        <h2 className="text-xl font-black text-gray-900">Failed to load commission settings</h2>
        <p className="text-gray-500 font-bold">Please try again later</p>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-1 mb-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Commission Management</h1>
          <p className="text-gray-500 font-medium flex items-center gap-2">
            Set and manage transaction commission percentages per vendor
            <span className="h-1.5 w-1.5 rounded-full bg-gray-300" />
            <span className="text-gray-900">{data?.data?.length ?? 0} Vendors Configured</span>
          </p>
        </div>

        <Button
          onClick={() => setIsAddModalOpen(true)}
          className="rounded-xl font-bold bg-gray-900 hover:bg-gray-800 text-white h-11 shadow-lg shadow-gray-200"
        >
          <Plus size={18} className="mr-2" />
          Add Commission
        </Button>
      </div>

      {/* Add Modal */}
      <AddCommissionModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />

      {/* Filters */}
      <CommissionFilter
        searchTerm={search}
        onSearchChange={(val) => {
          setSearch(val)
          setPage(1)
        }}
        vendorFilter={vendorFilter}
        setVendorFilter={(val) => {
          setVendorFilter(val)
          setPage(1)
        }}
        onReset={handleReset}
      />

      {/* List */}
      {(() => {
        const vendorData = data?.data ?? []
        const totalCount = vendorData.length
        const totalPages = Math.ceil(totalCount / limit)
        const paginatedData = vendorData.slice((page - 1) * limit, page * limit)

        return (
          <>
            <CommissionList
              commissions={paginatedData}
              isLoading={isLoading}
              onEdit={handleEdit}
              page={page}
              limit={limit}
              totalCount={totalCount}
            />

            {totalPages > 1 && (
              <CommissionPagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
                className="mt-6"
              />
            )}
          </>
        )
      })()}

      {/* Edit Modal */}
      <EditCommissionModal
        isOpen={!!editingVendor}
        onClose={() => setEditingVendor(null)}
        vendor={editingVendor}
      />
    </div>
  )
}
