import { Package, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useProfile } from '../hooks/useProfile'
import { Skeleton } from '@/components/ui/skeleton'
import ProfileHeader from '../components/ProfilePage/ProfileHeader'
import ProfileOverview from '../components/ProfilePage/ProfileOverview'
import ProfileDetails from '../components/ProfilePage/ProfileDetails'
import ProfileCredentials from '../components/ProfilePage/ProfileCredentials'
import ProfileDocumentVault from '../components/ProfilePage/ProfileDocumentVault'

export default function ProfilePage() {
  const { data: profileData, isLoading, isError } = useProfile()
  const vendor = profileData?.data

  if (isLoading) {
    return (
      <div className="max-w-[1400px] mx-auto p-4 md:p-8 space-y-10 animate-pulse pb-20">
        <div className="flex justify-between items-center">
          <div className="space-y-4">
            <Skeleton className="h-10 w-64" />
            <Skeleton className="h-4 w-40" />
          </div>
          <Skeleton className="h-12 w-40 rounded-2xl" />
        </div>
        <div className="bg-white rounded-[2.5rem] border border-gray-100 h-96 shadow-sm" />
      </div>
    )
  }

  if (isError || !vendor) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <div className="p-4 bg-red-50 rounded-full">
          <Package size={48} className="text-red-500 opacity-50" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900">Profile not found</h2>
        <Button onClick={() => window.location.reload()} variant="outline" className="rounded-xl">
          Retry
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-[1400px] mx-auto p-4 md:p-8 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000 pb-20">
      <ProfileHeader vendor={vendor} />

      {/* Main Content */}
      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-[0_32px_84px_-20px_rgba(0,0,0,0.08)] overflow-hidden">
        <div className="p-8 lg:p-12 border-b border-gray-50 flex flex-col lg:flex-row items-center lg:items-start gap-10">
          <ProfileOverview vendor={vendor} />
          <ProfileDetails vendor={vendor} />
        </div>

        <ProfileCredentials vendor={vendor} />
        <ProfileDocumentVault vendor={vendor} />

        {vendor.rejectionReason && (
          <div className="px-8 lg:px-12 pb-10">
            <div className="p-6 bg-red-50 rounded-[2rem] border border-red-100 flex items-start gap-4">
              <div className="p-3 bg-red-100 text-red-600 rounded-2xl shrink-0">
                <AlertCircle size={24} />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-black text-red-600 uppercase tracking-widest">
                  Reviewer Notes
                </p>
                <p className="text-red-900 font-bold text-sm leading-relaxed">
                  {vendor.rejectionReason}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
