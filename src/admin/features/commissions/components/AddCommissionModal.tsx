import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Percent, Loader2, Store, Plus } from 'lucide-react'
import { useAddCommission, useAvailableVendors } from '../hooks/useCommissions'
import { toast } from 'sonner'
import { Label } from '@/components/ui/label'

interface AddCommissionModalProps {
  isOpen: boolean
  onClose: () => void
}

interface AvailableVendor {
  id: string
  storeName: string
}

export default function AddCommissionModal({ isOpen, onClose }: AddCommissionModalProps) {
  const [vendorId, setVendorId] = useState<string>('')
  const [percentage, setPercentage] = useState<string>('')

  const { data: vendors } = useAvailableVendors()
  const vendorList: AvailableVendor[] = Array.isArray(vendors)
    ? (vendors as AvailableVendor[])
    : ((vendors as { data?: AvailableVendor[] } | undefined)?.data ?? [])
  const addMutation = useAddCommission()

  const handleAdd = () => {
    if (!vendorId || !percentage) {
      toast.error('Please select a vendor and enter a rate')
      return
    }

    addMutation.mutate(
      { vendorId, percentage: Number(percentage) },
      {
        onSuccess: (data) => {
          toast.success(data.message)
          setVendorId('')
          setPercentage('')
          onClose()
        },
        onError: () => {
          toast.error('Failed to add commission rate')
        },
      }
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[450px] rounded-[32px] border-0 shadow-2xl p-8 bg-white/95 backdrop-blur-xl">
        <DialogHeader className="space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-gray-900 flex items-center justify-center text-white mb-2">
            <Plus size={24} />
          </div>
          <DialogTitle className="text-2xl font-black text-gray-900">Add Commission</DialogTitle>
          <p className="text-gray-500 font-medium">
            Define a new commission rate for a platform vendor.
          </p>
        </DialogHeader>

        <div className="py-6 space-y-6">
          <div className="space-y-3">
            <Label className="text-sm font-black text-gray-400 uppercase tracking-widest ml-1">
              Select Vendor
            </Label>
            <Select value={vendorId} onValueChange={setVendorId}>
              <SelectTrigger className="h-14 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white focus:border-gray-200 transition-all font-bold text-gray-900 pl-12 relative overflow-hidden shadow-none ring-0">
                <Store
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <SelectValue placeholder="Choose a vendor..." />
              </SelectTrigger>
              <SelectContent className="rounded-2xl border-gray-100 shadow-2xl p-2">
                {vendorList.map((vendor) => (
                  <SelectItem
                    key={vendor.id}
                    value={vendor.id}
                    className="rounded-xl px-4 py-3 font-bold text-gray-700 focus:bg-gray-50 focus:text-gray-900 cursor-pointer"
                  >
                    {vendor.storeName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-black text-gray-400 uppercase tracking-widest ml-1">
              Commission Rate
            </Label>
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-900 transition-colors">
                <Percent size={20} />
              </div>
              <Input
                type="number"
                value={percentage}
                onChange={(e) => setPercentage(e.target.value)}
                placeholder="Enter percentage (e.g. 10)"
                className="pl-12 h-14 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white focus:border-gray-200 transition-all shadow-none font-bold text-lg text-gray-900"
              />
            </div>
          </div>
        </div>

        <DialogFooter className="flex flex-col sm:flex-row gap-3 pt-4">
          <Button
            variant="ghost"
            onClick={onClose}
            className="flex-1 h-12 rounded-xl font-bold text-gray-500 hover:bg-gray-50"
          >
            Cancel
          </Button>
          <Button
            onClick={handleAdd}
            disabled={addMutation.isPending || !vendorId || !percentage}
            className="flex-1 h-12 rounded-xl font-bold bg-gray-900 hover:bg-gray-800 text-white shadow-lg shadow-gray-200"
          >
            {addMutation.isPending ? (
              <Loader2 className="animate-spin h-5 w-5" />
            ) : (
              'Save Commission'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
