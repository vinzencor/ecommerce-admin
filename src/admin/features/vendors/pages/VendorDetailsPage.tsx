import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ChevronLeft, Calendar, Package, CheckCircle2, XCircle, Edit, Loader2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import VendorOverview from '../components/VendorDetailsPage/VendorOverview'
import VendorStats from '../components/VendorDetailsPage/VendorStats'
import VendorActivityTabs from '../components/VendorDetailsPage/VendorActivityTabs'
import { useVendorById, useUpdateVendorStatus } from '../hooks/useVendors'

export default function VendorDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: vendor, isLoading, isError } = useVendorById(id)
  const { mutate: updateStatus, isPending: isUpdatingStatus } = useUpdateVendorStatus()

  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false)
  const [rejectionReason, setRejectionReason] = useState('')
  const vendorStatus = vendor?.status || 'PENDING'

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-transparent">
        <div className="animate-spin w-10 h-10 border-4 border-gray-900 border-t-transparent rounded-full" />
      </div>
    )
  }

  if (isError || !vendor) {
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-4">
        <div className="p-4 bg-red-50 rounded-full">
          <Package size={48} className="text-red-500 opacity-50" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900">Vendor not found</h2>
        <Button onClick={() => navigate('/admin/vendors')} variant="outline" className="rounded-xl">
          Back to list
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-[1400px] mx-auto p-4 md:p-8 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <Button
            variant="ghost"
            onClick={() => navigate('/admin/vendors')}
            className="h-12 w-12 p-0 rounded-2xl hover:bg-white hover:shadow-sm group transition-all"
          >
            <ChevronLeft
              size={28}
              className="text-gray-400 group-hover:text-gray-900 group-hover:-translate-x-1 transition-all"
            />
          </Button>
          <div>
            <h1 className="text-4xl font-black text-gray-900 tracking-tight leading-none mb-2">
              Vendor Center
            </h1>
            <div className="flex items-center gap-2">
              <Badge
                variant="secondary"
                className="bg-gray-900 text-white font-black rounded-lg px-3 py-1 text-[10px] tracking-widest"
              >
                ID: {vendor.id.substring(0, 8).toUpperCase()}
              </Badge>
              <span className="text-gray-300 font-bold text-sm">•</span>
              <span className="text-gray-500 font-bold text-xs uppercase tracking-widest flex items-center gap-1.5 opacity-60">
                <Calendar size={14} />
                Joined {vendor.joinedAt}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {vendorStatus === 'PENDING' ? (
            <>
              <Button
                onClick={() => updateStatus({ id: id as string, status: 'APPROVED' })}
                className="h-12 px-8 bg-green-600 hover:bg-green-700 text-white font-black rounded-2xl shadow-xl shadow-green-100 flex items-center gap-2 transition-all active:scale-95"
              >
                <CheckCircle2 size={20} />
                Approve Vendor
              </Button>
              <Button
                variant="outline"
                onClick={() => setIsRejectModalOpen(true)}
                className="h-12 px-8 bg-white border-red-200 text-red-600 hover:bg-red-50 font-black rounded-2xl flex items-center gap-2 transition-all active:scale-95"
              >
                <XCircle size={20} />
                Reject
              </Button>
            </>
          ) : (
            <Badge
              variant="outline"
              className={`h-12 px-8 rounded-2xl border-2 font-black text-xs uppercase tracking-[0.2em] flex items-center gap-3 ${
                vendorStatus === 'APPROVED' || vendorStatus === 'active'
                  ? 'bg-green-50 border-green-100 text-green-600'
                  : 'bg-red-50 border-red-100 text-red-600'
              }`}
            >
              {vendorStatus === 'APPROVED' || vendorStatus === 'active' ? (
                <CheckCircle2 size={20} />
              ) : (
                <XCircle size={20} />
              )}
              {vendorStatus}
            </Badge>
          )}

          <Button
            variant="outline"
            className="h-12 px-8 bg-white border-gray-200 text-gray-700 hover:bg-gray-50 font-black rounded-2xl flex items-center gap-2 transition-all active:scale-95 shadow-sm"
            onClick={() => navigate(`/admin/vendors/edit/${id}`)}
          >
            <Edit size={20} />
            Edit Profile
          </Button>
        </div>
      </div>

      {/* Main Content Layout - Expansive & Clean */}
      <div className="flex flex-col gap-10">
        {/* Full-width High-Fidelity Overview (Info + Verification Records) */}
        <section className="animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-100">
          <VendorOverview vendor={vendor} />
        </section>

        {/* Bottom Section: Stats followed by Activity */}
        <div className="space-y-10">
          <VendorStats
            stats={{
              totalSales: '₹0',
              totalProducts: vendor.totalProducts || 0,
              avgRating: 0,
              totalCommission: '₹0',
            }}
          />
          <VendorActivityTabs />
        </div>
      </div>

      {/* Rejection Modal */}
      <Dialog open={isRejectModalOpen} onOpenChange={setIsRejectModalOpen}>
        <DialogContent className="max-w-md rounded-[2rem] overflow-hidden p-0 gap-0 border-none shadow-2xl">
          <div className="h-3 bg-red-600 w-full" />
          <div className="p-10">
            <DialogHeader className="mb-8">
              <div className="flex items-center gap-4 mb-3 text-red-600">
                <div className="p-3 bg-red-50 rounded-2xl">
                  <XCircle size={28} />
                </div>
                <DialogTitle className="text-3xl font-black tracking-tighter">
                  Reject Vendor
                </DialogTitle>
              </div>
              <p className="text-gray-500 font-bold text-sm leading-relaxed">
                Please provide a precise reason for rejecting this vendor application. This will be
                shared with the store owner.
              </p>
            </DialogHeader>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                  Rejection Reason
                </label>
                <Textarea
                  placeholder="e.g. Incomplete documentation, poor image quality..."
                  className="min-h-[140px] rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-[12px] focus:ring-red-600/5 transition-all font-bold py-4 px-5 text-sm"
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                />
              </div>
            </div>

            <DialogFooter className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button
                variant="ghost"
                onClick={() => setIsRejectModalOpen(false)}
                className="h-14 px-8 rounded-2xl font-black text-gray-500 hover:bg-gray-50 flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={() => {
                  updateStatus(
                    { id: id as string, status: 'REJECTED', rejectionReason },
                    {
                      onSuccess: () => {
                        setIsRejectModalOpen(false)
                        setRejectionReason('')
                      },
                    }
                  )
                }}
                disabled={!rejectionReason.trim() || isUpdatingStatus}
                className="h-14 px-10 bg-red-600 hover:bg-red-700 text-white font-black rounded-2xl shadow-xl shadow-red-100 flex-1 transition-all active:scale-95"
              >
                {isUpdatingStatus ? (
                  <>
                    <Loader2 className="animate-spin mr-2" size={20} />
                    Rejecting...
                  </>
                ) : (
                  'Verify & Reject'
                )}
              </Button>
            </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
