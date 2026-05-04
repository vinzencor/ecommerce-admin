import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Trash2 } from 'lucide-react'

interface DeleteConfirmationModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title?: string
  description?: string
  loading?: boolean
}

export default function DeleteConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title = 'Are you absolutely sure?',
  description = 'This action cannot be undone. This will permanently delete the item and remove all associated data.',
  loading = false,
}: DeleteConfirmationModalProps) {
  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent className="rounded-2xl border-0 shadow-2xl bg-white/90 backdrop-blur-xl max-w-100">
        <AlertDialogHeader className="flex flex-col items-center text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center border border-red-100 text-red-500">
            <Trash2 className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <AlertDialogTitle className="text-2xl font-bold tracking-tight text-gray-900">
              {title}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-gray-500 font-medium px-2">
              {description}
            </AlertDialogDescription>
          </div>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex-col sm:flex-row gap-2 mt-6 sm:justify-center">
          <AlertDialogCancel
            onClick={onClose}
            disabled={loading}
            className="rounded-xl border-gray-200 h-11 sm:flex-1"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={(e: React.MouseEvent) => {
              e.preventDefault()
              onConfirm()
            }}
            disabled={loading}
            className="rounded-xl bg-red-500 hover:bg-red-600 shadow-[0_8px_20px_rgba(239,68,68,0.25)] h-11 sm:flex-1 font-bold"
          >
            {loading ? 'Deleting...' : 'Yes, Delete It'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
