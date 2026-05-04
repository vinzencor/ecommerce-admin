import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm, useWatch, type SubmitHandler } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { vendorSchema, type VendorFormValues } from '../schemas/vendor.schema'
import { ChevronLeft, ChevronRight, User, Store, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'

import AddVendorHeader from '../components/AddVendorPage/AddVendorHeader'
import AddProductStepper from '../../products/components/AddProductPage/AddProductStepper'
import AccountInfoStep from '../components/AddVendorPage/AccountInfoStep'
import BusinessDetailsStep from '../components/AddVendorPage/BusinessDetailsStep'
import DocumentsBankStep from '../components/AddVendorPage/DocumentsBankStep'

import { useVendorById, useUpdateVendorProfile } from '../hooks/useVendors'

const steps = [
  { id: 'account', title: 'Account Info', icon: User },
  { id: 'business', title: 'Business Details', icon: Store },
  { id: 'documents', title: 'Documents & Bank', icon: FileText },
]

export default function EditVendorPage() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const [currentStep, setCurrentStep] = useState(0)

  const { data: vendor, isLoading } = useVendorById(id)

  const { mutate: updateVendor, isPending } = useUpdateVendorProfile()

  const form = useForm<VendorFormValues>({
    resolver: zodResolver(vendorSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      BusinessName: '',
      BusinessAddress: '',
      GSTNumber: '',
      alternativePhone: '',
      bankname: '',
      bankaccountnumber: '',
      bankifscode: '',
      BusinessLogo: undefined,
      IdProof: undefined,
      pancard: undefined,
    },
  })
  const existingBusinessLogo = vendor?.businessLogo
  const existingIdProof = vendor?.idProof
  const existingPan = vendor?.panCard

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = form

  const vendorName = useWatch({ control, name: 'name' })

  useEffect(() => {
    if (!vendor) return

    console.log('Vendor Data:', vendor)

    reset({
      name: vendor.name ?? '',
      email: vendor.email ?? '',
      phone: vendor.phone ?? '',
      alternativePhone: vendor.alternativePhone ?? '',

      BusinessName: vendor.BusinessName,
      BusinessAddress: vendor.address,
      GSTNumber: vendor.gstNumber,

      bankname: vendor.bankName ?? '',
      bankaccountnumber: vendor.bankAccountNumber ?? '',
      bankifscode: vendor.bankIfsCode ?? '',

      BusinessLogo: undefined,
      IdProof: undefined,
      pancard: undefined,
    })
  }, [vendor, reset])

  const onSubmit: SubmitHandler<VendorFormValues> = (values) => {
    if (!id) return

    const formData = new FormData()

    formData.append('name', values.name)
    formData.append('email', values.email)
    formData.append('phone', values.phone)

    formData.append('BusinessName', values.BusinessName)
    formData.append('BusinessAddress', values.BusinessAddress)
    formData.append('GSTNumber', values.GSTNumber)

    if (values.alternativePhone) {
      formData.append('alternativePhone', values.alternativePhone)
    }

    formData.append('bankname', values.bankname)
    formData.append('bankaccountnumber', values.bankaccountnumber)
    formData.append('bankifscode', values.bankifscode)

    if (values.BusinessLogo instanceof File) {
      formData.append('BusinessLogo', values.BusinessLogo)
    }

    if (values.IdProof instanceof File) {
      formData.append('IdProof', values.IdProof)
    }

    if (values.pancard instanceof File) {
      formData.append('pancard', values.pancard)
    }

    updateVendor(
      { id, data: formData },
      {
        onSuccess: () => navigate('/admin/vendors'),
      }
    )
  }

  if (isLoading) {
    return <div className="p-10">Loading vendor...</div>
  }

  return (
    <div className="mx-auto space-y-8 pb-20">
      <AddVendorHeader vendorName={vendorName} isEdit />

      <AddProductStepper steps={steps} currentStep={currentStep} onStepClick={setCurrentStep} />

      <div className="bg-white p-8 rounded-3xl border shadow-sm">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {currentStep === 0 && <AccountInfoStep register={register} errors={errors} />}

          {currentStep === 1 && <BusinessDetailsStep register={register} errors={errors} />}

          {currentStep === 2 && (
            <DocumentsBankStep
              register={register}
              errors={errors}
              control={control}
              existingBusinessLogo={existingBusinessLogo}
              existingIdProof={existingIdProof}
              existingPan={existingPan}
            />
          )}
        </form>
      </div>

      <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm mt-8">
        <Button
          variant="ghost"
          onClick={() => setCurrentStep((p) => p - 1)}
          disabled={currentStep === 0}
          className="h-12 px-6 rounded-xl font-bold flex items-center gap-2"
        >
          <ChevronLeft size={18} /> Previous
        </Button>

        {currentStep === steps.length - 1 ? (
          <Button
            onClick={() => handleSubmit(onSubmit)()}
            disabled={isPending}
            className="h-12 px-8 bg-gray-900 hover:bg-black text-white font-bold rounded-xl shadow-lg transition-all"
          >
            {isPending ? 'Updating Vendor...' : 'Finish & Update Vendor'}
          </Button>
        ) : (
          <Button
            onClick={() => setCurrentStep((p) => p + 1)}
            className="h-12 px-8 bg-gray-900 hover:bg-black text-white font-bold rounded-xl shadow-lg transition-all flex items-center gap-2"
          >
            Next Step
            <ChevronRight size={18} />
          </Button>
        )}
      </div>
    </div>
  )
}
