import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'

interface AddVendorHeaderProps {
  vendorName: string
  isEdit?: boolean
}

export default function AddVendorHeader({ vendorName, isEdit = false }: AddVendorHeaderProps) {
  const navigate = useNavigate()

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/admin/vendors')}
          className="h-10 w-10 p-0 rounded-xl hover:bg-white hover:shadow-sm"
        >
          <ChevronLeft size={20} className="text-gray-500" />
        </Button>
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">
            {isEdit ? 'Edit Vendor' : 'Add New Vendor'}
          </h1>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">
            {vendorName || (isEdit ? 'Vendor Details' : 'New Vendor Account')}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          onClick={() => navigate('/admin/vendors')}
          className="font-bold text-gray-500 rounded-xl"
        >
          Discard
        </Button>
      </div>
    </div>
  )
}
