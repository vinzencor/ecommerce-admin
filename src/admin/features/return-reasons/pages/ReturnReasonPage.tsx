import { useState } from 'react'
import { Plus, Edit2, Trash2, ShieldCheck, ShieldAlert, AlertCircle, RefreshCw, X, Save, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useReturnReasons, useReturnReasonActions } from '../hooks/useReturnReasons'
import { type ReturnReason } from '../api/returnReason.api'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'

export default function ReturnReasonPage() {
  const [filterType, setFilterType] = useState<string>('ALL')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingReason, setEditingReason] = useState<ReturnReason | null>(null)
  
  // Form State
  const [reasonText, setReasonText] = useState('')
  const [reasonType, setReasonType] = useState<'CANCEL' | 'RETURN'>('RETURN')
  const [isActive, setIsActive] = useState(true)

  const { data, isLoading } = useReturnReasons(filterType === 'ALL' ? undefined : filterType)
  const { createReason, updateReason, deleteReason } = useReturnReasonActions()

  const handleOpenModal = (reason?: ReturnReason) => {
    if (reason) {
      setEditingReason(reason)
      setReasonText(reason.reason)
      setReasonType(reason.type)
      setIsActive(reason.isActive)
    } else {
      setEditingReason(null)
      setReasonText('')
      setReasonType('RETURN')
      setIsActive(true)
    }
    setIsModalOpen(true)
  }

  const handleSubmit = () => {
    if (!reasonText.trim()) return

    const data = {
      reason: reasonText,
      type: reasonType,
      isActive: isActive
    }

    if (editingReason) {
      updateReason.mutate({ id: editingReason.id, data }, {
        onSuccess: () => setIsModalOpen(false)
      })
    } else {
      createReason.mutate(data, {
        onSuccess: () => setIsModalOpen(false)
      })
    }
  }

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this reason?')) {
      deleteReason.mutate(id)
    }
  }

  const reasons = data?.data || []

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-gray-900">Return & Cancel Reasons</h1>
          <p className="text-gray-500 font-medium mt-1">Manage valid reasons for customers to request returns or cancellations</p>
        </div>
        <Button 
          onClick={() => handleOpenModal()}
          className="h-12 px-6 bg-gray-900 hover:bg-black text-white rounded-2xl font-bold shadow-xl shadow-gray-200 transition-all active:scale-95 group"
        >
          <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform duration-300" />
          Add New Reason
        </Button>
      </div>

      {/* Filters & Stats */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="bg-white p-1 rounded-2xl border border-gray-100 shadow-sm flex items-center">
          <button 
            onClick={() => setFilterType('ALL')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${filterType === 'ALL' ? 'bg-gray-900 text-white shadow-lg' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            All Reasons
          </button>
          <button 
            onClick={() => setFilterType('RETURN')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${filterType === 'RETURN' ? 'bg-orange-500 text-white shadow-lg' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            Returns
          </button>
          <button 
            onClick={() => setFilterType('CANCEL')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${filterType === 'CANCEL' ? 'bg-blue-500 text-white shadow-lg' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            Cancellations
          </button>
        </div>
        
        <div className="flex-1" />
        
        <div className="flex items-center gap-2 px-4 py-2.5 bg-green-50 rounded-2xl border border-green-100">
          <ShieldCheck className="w-4 h-4 text-green-600" />
          <span className="text-sm font-bold text-green-700">{reasons.filter(r => r.isActive).length} Active</span>
        </div>
      </div>

      {/* Grid List */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="h-48 bg-gray-50 rounded-[32px] animate-pulse border border-gray-100" />
          ))}
        </div>
      ) : reasons.length === 0 ? (
        <div className="bg-gray-50 rounded-[40px] border-2 border-dashed border-gray-200 py-24 text-center">
          <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-sm">
            <AlertCircle className="w-10 h-10 text-gray-300" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No reasons found</h3>
          <p className="text-gray-500 max-w-xs mx-auto">Add your first reason to start managing customer requests.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason) => (
            <div 
              key={reason.id}
              className={`group bg-white p-8 rounded-[32px] border transition-all duration-500 hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)] relative overflow-hidden ${reason.isActive ? 'border-gray-100' : 'border-gray-100 opacity-75'}`}
            >
              {/* Type Badge */}
              <div className="flex items-center justify-between mb-6">
                <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${reason.type === 'RETURN' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'}`}>
                  {reason.type === 'RETURN' ? 'Return Reason' : 'Cancel Reason'}
                </div>
                <div className={`w-2.5 h-2.5 rounded-full ${reason.isActive ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 'bg-gray-300'}`} />
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-8 line-clamp-2 leading-tight group-hover:text-gray-600 transition-colors">
                {reason.reason}
              </h3>

              <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  Added {new Date(reason.createdAt).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => handleOpenModal(reason)}
                    className="p-3 bg-gray-50 text-gray-600 rounded-2xl hover:bg-gray-900 hover:text-white transition-all duration-300 active:scale-90"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button 
                    onClick={() => handleDelete(reason.id)}
                    className="p-3 bg-red-50 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all duration-300 active:scale-90"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              {!reason.isActive && (
                <div className="absolute top-0 right-0 p-4">
                  <ShieldAlert className="w-5 h-5 text-gray-300" />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[500px] rounded-[40px] border-none shadow-2xl p-0 overflow-hidden bg-white">
          <div className="p-8 pb-0">
            <DialogHeader>
              <DialogTitle className="text-2xl font-black text-gray-900">
                {editingReason ? 'Edit Reason' : 'Add New Reason'}
              </DialogTitle>
            </DialogHeader>
          </div>

          <div className="p-8 space-y-6">
            <div className="space-y-2">
              <Label className="text-sm font-bold text-gray-700 ml-1">Reason Text</Label>
              <Input 
                value={reasonText}
                onChange={(e) => setReasonText(e.target.value)}
                placeholder="e.g. Item was defective on arrival"
                className="h-14 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-medium"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-bold text-gray-700 ml-1">Category</Label>
                <Select 
                  value={reasonType} 
                  onValueChange={(v: 'CANCEL' | 'RETURN') => setReasonType(v)}
                >
                  <SelectTrigger className="h-14 rounded-2xl bg-gray-50 border-gray-100 font-bold focus:ring-0">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border-gray-100 shadow-xl">
                    <SelectItem value="RETURN" className="font-bold py-3 rounded-xl">Return</SelectItem>
                    <SelectItem value="CANCEL" className="font-bold py-3 rounded-xl">Cancellation</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-bold text-gray-700 ml-1">Status</Label>
                <div className="h-14 flex items-center justify-between px-5 bg-gray-50 rounded-2xl border border-gray-100">
                  <span className="text-sm font-bold text-gray-600">{isActive ? 'Active' : 'Inactive'}</span>
                  <Switch checked={isActive} onCheckedChange={setIsActive} className="data-[state=checked]:bg-green-500" />
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 bg-gray-50 flex items-center justify-end gap-3">
            <Button 
              variant="ghost" 
              onClick={() => setIsModalOpen(false)}
              className="h-12 px-6 rounded-xl font-bold text-gray-500 hover:text-gray-900 hover:bg-white transition-all"
            >
              Discard
            </Button>
            <Button 
              onClick={handleSubmit}
              disabled={!reasonText.trim() || createReason.isPending || updateReason.isPending}
              className="h-12 px-8 bg-gray-900 hover:bg-black text-white rounded-xl font-bold shadow-lg transition-all active:scale-95"
            >
              {(createReason.isPending || updateReason.isPending) ? (
                <RefreshCw className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Save className="w-5 h-5 mr-2" />
                  Save Reason
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
