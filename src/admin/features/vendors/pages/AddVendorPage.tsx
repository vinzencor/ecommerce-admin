import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm, useWatch, type SubmitHandler } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { vendorSchema, type VendorFormValues } from '../schemas/vendor.schema'
import { ChevronLeft, ChevronRight, User, Store, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import AddProductStepper from '../../products/components/AddProductPage/AddProductStepper'
import AddVendorHeader from '../components/AddVendorPage/AddVendorHeader'
import AccountInfoStep from '../components/AddVendorPage/AccountInfoStep'
import BusinessDetailsStep from '../components/AddVendorPage/BusinessDetailsStep'
import DocumentsBankStep from '../components/AddVendorPage/DocumentsBankStep'
import { useCreateVendor } from '../hooks/useVendors'

const steps = [
  { id: 'account', title: 'Account Info', icon: User },
  { id: 'business', title: 'Business Details', icon: Store },
  { id: 'documents', title: 'Documents & Bank', icon: FileText },
]

export default function AddVendorPage() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(0)
  const { mutate: createVendor, isPending } = useCreateVendor()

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

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = form

  const vendorName = useWatch({ control, name: 'name' })

  const onSubmit: SubmitHandler<VendorFormValues> = (data) => {
    const formData = new FormData()

    // Account Info
    formData.append('name', data.name)
    formData.append('email', data.email)
    formData.append('phone', data.phone)
    formData.append('password', 'Vendor@123') // Default password as per current flow

    // Business Details
    formData.append('BusinessName', data.BusinessName)
    formData.append('BusinessAddress', data.BusinessAddress)
    formData.append('GSTNumber', data.GSTNumber)
    if (data.alternativePhone) formData.append('alternativePhone', data.alternativePhone)

    // Bank Details
    formData.append('bankname', data.bankname)
    formData.append('bankaccountnumber', data.bankaccountnumber)
    formData.append('bankifscode', data.bankifscode)

    // Files
    if (data.BusinessLogo instanceof File) formData.append('BusinessLogo', data.BusinessLogo)
    if (data.IdProof instanceof File) formData.append('IdProof', data.IdProof)
    if (data.pancard instanceof File) formData.append('pancard', data.pancard)

    createVendor(formData, {
      onSuccess: () => navigate('/admin/vendors'),
    })
  }

  const stepFields: Record<number, (keyof VendorFormValues)[]> = {
    0: ['name', 'email', 'phone', 'alternativePhone'],
    1: ['BusinessName', 'BusinessAddress', 'GSTNumber'],
    2: ['bankname', 'bankaccountnumber', 'bankifscode'],
  }

  const nextStep = async () => {
    const isValid = await form.trigger(stepFields[currentStep])
    if (isValid && currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1)
  }

  return (
    <div className="mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <AddVendorHeader vendorName={vendorName} />

      <AddProductStepper steps={steps} currentStep={currentStep} onStepClick={setCurrentStep} />

      {/* Form Content */}
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm min-h-100">
        <form className="space-y-8" onSubmit={handleSubmit(onSubmit)}>
          {currentStep === 0 && <AccountInfoStep register={register} errors={errors} />}
          {currentStep === 1 && <BusinessDetailsStep register={register} errors={errors} />}
          {currentStep === 2 && (
            <DocumentsBankStep register={register} errors={errors} control={control} />
          )}
        </form>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm mt-8">
        <Button
          variant="ghost"
          onClick={prevStep}
          disabled={currentStep === 0}
          className="h-12 px-6 rounded-xl font-bold flex items-center gap-2"
        >
          <ChevronLeft size={18} />
          Previous
        </Button>

        {currentStep === steps.length - 1 ? (
          <Button
            onClick={() => handleSubmit(onSubmit)()}
            disabled={isPending}
            className="h-12 px-8 bg-gray-900 hover:bg-black text-white font-bold rounded-xl shadow-lg transition-all"
          >
            {isPending ? 'Creating Vendor...' : 'Finish & Create Vendor'}
          </Button>
        ) : (
          <Button
            onClick={nextStep}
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
