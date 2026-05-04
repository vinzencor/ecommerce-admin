import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Save, X, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

import OfferDetailsSection from './OfferDetailsSection'
import OfferProductsSection from './OfferProductsSection'
import OfferSettingsSection from './OfferSettingsSection'
import OfferSummaryCard from './OfferSummaryCard'

import { useForm, FormProvider } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { offerSchema, type OfferFormValues } from '../../schemas/offer.schema'

export type { OfferFormValues as OfferFormData }

interface OfferFormProps {
  initialData?: Partial<OfferFormValues>
  isEditing?: boolean
  onSubmit: (data: OfferFormValues) => void
  isLoading?: boolean
}

export default function OfferForm({
  initialData,
  isEditing = false,
  onSubmit,
  isLoading = false,
}: OfferFormProps) {
  const navigate = useNavigate()

  const methods = useForm<OfferFormValues>({
    resolver: zodResolver(offerSchema),
    defaultValues: {
      title: initialData?.title || '',
      description: initialData?.description || '',
      discountType: initialData?.discountType || 'PERCENTAGE',
      discountValue: initialData?.discountValue || 0,
      startDate: initialData?.startDate || '',
      endDate: initialData?.endDate || '',
      productIds: initialData?.productIds || [],
      isActive: initialData?.isActive ?? true,
    },
  })

  const { handleSubmit } = methods

  const onFormSubmit = (data: OfferFormValues) => {
    onSubmit(data)
  }

  return (
    <FormProvider {...methods}>
      <div className="max-w-4xl mx-auto pb-20">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-xl bg-white border border-gray-100 shadow-sm transition-all hover:bg-gray-50 active:scale-95"
              onClick={() => navigate('/admin/offers')}
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
                {isEditing ? 'Edit Offer' : 'Create New Offer'}
              </h1>
              <p className="text-gray-500 font-medium">
                {isEditing ? 'Update promotional details' : 'Set up a new discount campaign'}
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content Info */}
            <div className="lg:col-span-2 space-y-6">
              <OfferDetailsSection />
              <OfferProductsSection />
            </div>

            {/* Settings Section */}
            <div className="space-y-6">
              <OfferSettingsSection />
              <OfferSummaryCard />

              <div className="flex flex-col gap-3 pt-4">
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gray-900 hover:bg-black text-white font-bold rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.15)] h-14 transition-all active:scale-[0.98]"
                >
                  <span className="flex items-center gap-2">
                    {isLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <Save className="w-5 h-5" />
                    )}
                    {isEditing ? 'Update Offer' : 'Create Offer'}
                  </span>
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  className="w-full h-14 rounded-2xl font-bold text-gray-500 hover:text-gray-900 hover:bg-gray-100/50 transition-all"
                  onClick={() => navigate('/admin/offers')}
                >
                  <X className="w-5 h-5 mr-2" />
                  Discard
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </FormProvider>
  )
}
