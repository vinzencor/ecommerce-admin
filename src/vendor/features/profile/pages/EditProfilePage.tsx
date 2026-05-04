import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm, FormProvider } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2, Save } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useProfile, useUpdateProfile } from '../hooks/useProfile'
import { vendorProfileSchema, type VendorProfileValues } from '../schemas/profile.schema'
import { Skeleton } from '@/components/ui/skeleton'

// Sub-components
import EditProfileHeader from '../components/EditProfilePage/EditProfileHeader'
import BasicInfoForm from '../components/EditProfilePage/BasicInfoForm'
import CredentialForm from '../components/EditProfilePage/CredentialForm'
import DocumentUploadForm from '../components/EditProfilePage/DocumentUploadForm'

export default function EditProfilePage() {
  const navigate = useNavigate()
  const { data: profileData, isLoading } = useProfile()
  const { mutate: updateProfile, isPending: isUpdating } = useUpdateProfile()

  const methods = useForm<VendorProfileValues>({
    resolver: zodResolver(vendorProfileSchema),
    defaultValues: {
      storeName: '',
      category: '',
      ownerName: '',
      phone: '',
      alternativePhone: '',
      address: '',
      gstNumber: '',
      bankName: '',
      bankAccountNumber: '',
      bankIfsCode: '',
    },
  })

  const { handleSubmit, reset } = methods

  useEffect(() => {
    if (profileData?.data) {
      const vendor = profileData.data
      reset({
        storeName: vendor.storeName || '',
        category: vendor.category || '',
        ownerName: vendor.ownerName || '',
        phone: vendor.phone || '',
        alternativePhone: vendor.alternativePhone || '',
        address: vendor.address || '',
        gstNumber: vendor.gstNumber || '',
        bankName: vendor.bankName || '',
        bankAccountNumber: vendor.bankAccountNumber || '',
        bankIfsCode: vendor.bankIfsCode || '',
        businessLogo: vendor.businessLogo || null,
        idProof: vendor.idProof || null,
        gstCertificate: vendor.gstCertificate || null,
        tradeLicense: vendor.tradeLicense || null,
        bankPassbook: vendor.bankPassbook || null,
        panCard: vendor.panCard || null,
      })
    }
  }, [profileData, reset])

  const onSubmit = (values: VendorProfileValues) => {
    const formData = new FormData()

    // Append text fields
    ;(Object.keys(values) as Array<keyof VendorProfileValues>).forEach((key) => {
      const value = values[key]
      if (value !== null && value !== undefined && !(value instanceof File)) {
        formData.append(key, String(value))
      }
    })

    // Append files
    if (values.businessLogo instanceof File) formData.append('businessLogo', values.businessLogo)
    if (values.idProof instanceof File) formData.append('idProof', values.idProof)
    if (values.gstCertificate instanceof File)
      formData.append('gstCertificate', values.gstCertificate)
    if (values.tradeLicense instanceof File) formData.append('tradeLicense', values.tradeLicense)
    if (values.bankPassbook instanceof File) formData.append('bankPassbook', values.bankPassbook)
    if (values.panCard instanceof File) formData.append('panCard', values.panCard)

    updateProfile(formData, {
      onSuccess: () => {
        navigate('/vendor/profile')
      },
    })
  }

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto p-4 md:p-8 space-y-8 animate-pulse pb-20">
        <Skeleton className="h-10 w-48" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Skeleton className="h-32 w-full rounded-3xl" />
          <Skeleton className="h-32 w-full rounded-3xl" />
        </div>
      </div>
    )
  }

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-5xl mx-auto p-4 md:p-8 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20"
      >
        <EditProfileHeader isUpdating={isUpdating} onSave={handleSubmit(onSubmit)} />

        <div className="grid grid-cols-1 gap-10">
          <BasicInfoForm />
          <CredentialForm />
          <DocumentUploadForm />
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end pt-10 border-t border-gray-100">
          <div className="flex gap-4">
            <Button
              type="button"
              variant="ghost"
              onClick={() => navigate('/vendor/profile')}
              className="h-14 px-10 rounded-2xl font-black text-gray-400 hover:text-gray-900 transition-all uppercase tracking-widest"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isUpdating}
              className="h-14 px-12 bg-gray-900 hover:bg-black text-white font-black rounded-2xl shadow-xl shadow-gray-200 transition-all flex items-center gap-3 active:scale-95 uppercase tracking-widest"
            >
              {isUpdating ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Save className="w-5 h-5" />
              )}
              Save Profile
            </Button>
          </div>
        </div>
      </form>
    </FormProvider>
  )
}
