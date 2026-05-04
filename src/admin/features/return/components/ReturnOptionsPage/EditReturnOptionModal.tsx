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
import { Loader2, Type } from 'lucide-react'
import { useUpdateReturnOption } from '../../hooks/useReturnOptions'
import { toast } from 'sonner'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import type { ReturnOption } from '../../api/return-options.api'

interface EditReturnOptionModalProps {
  isOpen: boolean
  onClose: () => void
  option: ReturnOption | null
}

export default function EditReturnOptionModal({
  isOpen,
  onClose,
  option,
}: EditReturnOptionModalProps) {
  const [reason, setReason] = useState<string>(option?.reason || '')
  const [isActive, setIsActive] = useState<boolean>(option?.status === 'Active')

  const [prevOptionId, setPrevOptionId] = useState<string | undefined>(option?.id)

  if (option?.id !== prevOptionId) {
    setPrevOptionId(option?.id)
    setReason(option?.reason || '')
    setIsActive(option?.status === 'Active')
  }

  const updateMutation = useUpdateReturnOption()

  const handleUpdate = () => {
    if (!option) return
    if (!reason.trim()) {
      toast.error('Please enter a return reason')
      return
    }

    updateMutation.mutate(
      { id: option.id, reason: reason.trim(), isActive },
      {
        onSuccess: (data) => {
          toast.success(data.message)
          onClose()
        },
        onError: () => {
          toast.error('Failed to update return option')
        },
      }
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[450px] rounded-[32px] border-0 shadow-2xl p-8 bg-white/95 backdrop-blur-xl">
        <DialogHeader className="space-y-3">
          <DialogTitle className="text-2xl font-black text-gray-900">Edit Option</DialogTitle>
          <p className="text-gray-500 font-medium">
            Update the return reason or change its status.
          </p>
        </DialogHeader>

        <div className="py-6 space-y-6">
          <div className="space-y-3">
            <Label className="text-sm font-black text-gray-400 uppercase tracking-widest ml-1">
              Return Reason
            </Label>
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-900 transition-colors">
                <Type size={20} />
              </div>
              <Input
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Reason..."
                className="pl-12 h-14 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white focus:border-gray-200 transition-all shadow-none font-bold text-gray-900"
              />
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
            <div className="space-y-1">
              <Label className="font-bold text-gray-900">Active Status</Label>
              <p className="text-sm font-medium text-gray-500">Customers can select this option</p>
            </div>
            <Switch
              checked={isActive}
              onCheckedChange={setIsActive}
              className="data-[state=checked]:bg-gray-900"
            />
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
            onClick={handleUpdate}
            disabled={updateMutation.isPending || !reason.trim()}
            className="flex-1 h-12 rounded-xl font-bold bg-gray-900 hover:bg-gray-800 text-white shadow-lg shadow-gray-200"
          >
            {updateMutation.isPending ? (
              <Loader2 className="animate-spin h-5 w-5" />
            ) : (
              'Update Option'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
