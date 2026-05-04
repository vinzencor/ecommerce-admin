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
import { Percent, Loader2 } from 'lucide-react'
import { useUpdateCommission } from '../hooks/useCommissions'
import { toast } from 'sonner'

interface EditCommissionModalProps {
  isOpen: boolean
  onClose: () => void
  vendor: {
    id: string
    name: string
    currentPercentage: number
  } | null
}

export default function EditCommissionModal({ isOpen, onClose, vendor }: EditCommissionModalProps) {
  const [percentage, setPercentage] = useState<number>(vendor?.currentPercentage || 0)
  const [prevVendorId, setPrevVendorId] = useState<string | undefined>(vendor?.id)

  if (vendor?.id !== prevVendorId) {
    setPrevVendorId(vendor?.id)
    setPercentage(vendor?.currentPercentage || 0)
  }

  const updateMutation = useUpdateCommission()

  const handleUpdate = () => {
    if (!vendor) return

    updateMutation.mutate(
      { vendorId: vendor.id, percentage },
      {
        onSuccess: (data) => {
          toast.success(data.message)
          onClose()
        },
        onError: () => {
          toast.error('Failed to update commission rate')
        },
      }
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[400px] rounded-[32px] border-0 shadow-2xl p-8 bg-white/95 backdrop-blur-xl">
        <DialogHeader className="space-y-3">
          <DialogTitle className="text-2xl font-black text-gray-900">Edit Commission</DialogTitle>
          <p className="text-gray-500 font-medium">
            Updating rate for <span className="text-gray-900 font-bold">{vendor?.name}</span>
          </p>
        </DialogHeader>

        <div className="py-6">
          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-900 transition-colors">
              <Percent size={20} />
            </div>
            <Input
              type="number"
              value={percentage}
              onChange={(e) => setPercentage(Number(e.target.value))}
              placeholder="Commission Percentage"
              className="pl-12 h-14 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white focus:border-gray-200 transition-all shadow-none font-bold text-lg text-gray-900"
            />
          </div>
        </div>

        <DialogFooter className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="ghost"
            onClick={onClose}
            className="flex-1 h-12 rounded-xl font-bold text-gray-500 hover:bg-gray-50"
          >
            Cancel
          </Button>
          <Button
            onClick={handleUpdate}
            disabled={updateMutation.isPending}
            className="flex-1 h-12 rounded-xl font-bold bg-gray-900 hover:bg-gray-800 text-white shadow-lg shadow-gray-200"
          >
            {updateMutation.isPending ? (
              <Loader2 className="animate-spin h-5 w-5" />
            ) : (
              'Update Rate'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
