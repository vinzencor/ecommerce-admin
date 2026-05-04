import { useNavigate } from 'react-router-dom'
import { ChevronLeft, User, Loader2, Save } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface EditProfileHeaderProps {
  isUpdating: boolean
  onSave: () => void
}

export default function EditProfileHeader({ isUpdating, onSave }: EditProfileHeaderProps) {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          onClick={() => navigate('/vendor/profile')}
          className="h-12 w-12 p-0 rounded-2xl hover:bg-white hover:shadow-sm group transition-all"
        >
          <ChevronLeft
            size={24}
            className="text-gray-400 group-hover:text-gray-900 transition-all"
          />
        </Button>
        <div className="p-3 bg-gray-900 rounded-2xl shadow-lg shadow-gray-200 ml-2">
          <User className="text-white" size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Edit Profile</h1>
          <p className="text-gray-500 font-medium">Update your store and business information</p>
        </div>
      </div>

      <Button
        onClick={onSave}
        disabled={isUpdating}
        className="h-12 px-8 bg-gray-900 hover:bg-black text-white font-bold rounded-xl shadow-lg shadow-gray-200 transition-all flex items-center gap-2 active:scale-95 disabled:opacity-50"
      >
        {isUpdating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
        {isUpdating ? 'Saving...' : 'Save Changes'}
      </Button>
    </div>
  )
}
