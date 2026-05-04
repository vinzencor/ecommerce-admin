import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Save, X, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useForm, FormProvider } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { bannerSchema, type BannerFormValues } from '../../schemas/banner.schema'

import BannerDetailsSection from './BannerDetailsSectionForm'
import BannerProductsSection from './BannerProductsSection'
import BannerSettingsSection from './BannerSettingsSection'

interface BannerFormProps {
  initialData?: BannerFormValues
  isEditing?: boolean
  onSubmit: (data: BannerFormValues) => void
  isLoading?: boolean
}

export default function BannerForm({
  initialData,
  isEditing = false,
  onSubmit,
  isLoading = false,
}: BannerFormProps) {
  const navigate = useNavigate()

  const methods = useForm<BannerFormValues>({
    resolver: zodResolver(bannerSchema),
    defaultValues: initialData || {
      title: '',
      startDate: '',
      endDate: '',
      productIds: [],
      isActive: true,
      image: null,
      type: '',
      linkType: 'PRODUCT',
      linkValue: '',
    },
  })

  const { handleSubmit } = methods

  return (
    <div className="max-w-4xl mx-auto pb-20">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-xl bg-white border border-gray-100 shadow-sm transition-all hover:bg-gray-50 active:scale-95"
            onClick={() => navigate('/admin/banners')}
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
              {isEditing ? 'Edit Banner' : 'Create New Banner'}
            </h1>
            <p className="text-gray-500 font-medium">
              {isEditing ? 'Update banner details' : 'Set up a new banner'}
            </p>
          </div>
        </div>
      </div>

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content Info */}
            <div className="lg:col-span-2 space-y-6">
              <BannerDetailsSection />
              <BannerProductsSection />
            </div>

            {/* Settings Section */}
            <div className="space-y-6">
              <BannerSettingsSection />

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
                    {isEditing ? 'Update Banner' : 'Create Banner'}
                  </span>
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  className="w-full h-14 rounded-2xl font-bold text-gray-500 hover:text-gray-900 hover:bg-gray-100/50 transition-all"
                  onClick={() => navigate('/admin/banners')}
                >
                  <X className="w-5 h-5 mr-2" />
                  Discard
                </Button>
              </div>
            </div>
          </div>
        </form>
      </FormProvider>
    </div>
  )
}
