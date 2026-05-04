import { useState } from 'react'
import { useReturnOptions } from '../hooks/useReturnOptions'
import ReturnOptionsList from '../components/ReturnOptionsPage/ReturnOptionsList'
import AddReturnOptionModal from '../components/ReturnOptionsPage/AddReturnOptionModal'
import EditReturnOptionModal from '../components/ReturnOptionsPage/EditReturnOptionModal'
import { AlertCircle, Plus, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { ReturnOption } from '../api/return-options.api'

export default function ReturnOptionsPage() {
  const [search, setSearch] = useState('')
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [editingOption, setEditingOption] = useState<ReturnOption | null>(null)

  const { data, isLoading, error } = useReturnOptions(search)

  const handleEdit = (option: ReturnOption) => {
    setEditingOption(option)
  }

  if (error) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center space-y-4">
        <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-500">
          <AlertCircle size={32} />
        </div>
        <h2 className="text-xl font-black text-gray-900">Failed to load return options</h2>
        <p className="text-gray-500 font-bold">Please try again later</p>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-1 mb-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Return Options</h1>
          <p className="text-gray-500 font-medium flex items-center gap-2">
            Manage the reasons customers can select when returning items
            <span className="h-1.5 w-1.5 rounded-full bg-gray-300" />
            <span className="text-gray-900">{data?.data?.length ?? 0} Options Configured</span>
          </p>
        </div>

        <Button
          onClick={() => setIsAddModalOpen(true)}
          className="rounded-xl font-bold bg-gray-900 hover:bg-gray-800 text-white h-11 shadow-lg shadow-gray-200"
        >
          <Plus size={18} className="mr-2" />
          Add Option
        </Button>
      </div>

      {/* Add Modal */}
      <AddReturnOptionModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />

      {/* Search Filter Container Match */}
      <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] mb-6 space-y-4 md:space-y-0 md:flex md:items-center md:gap-4">
        <div className="relative flex-1 group">
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-900 transition-colors">
            <Search size={18} />
          </div>
          <Input
            placeholder="Search reasons..."
            className="pl-11 h-12 min-h-12 bg-gray-50/50 border-gray-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-medium"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* List */}
      <ReturnOptionsList options={data?.data ?? []} isLoading={isLoading} onEdit={handleEdit} />

      {/* Edit Modal */}
      <EditReturnOptionModal
        isOpen={!!editingOption}
        onClose={() => setEditingOption(null)}
        option={editingOption}
      />
    </div>
  )
}
