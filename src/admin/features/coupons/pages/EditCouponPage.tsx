import { useNavigate, useParams } from 'react-router-dom'
import { Save, X, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useForm, FormProvider, type SubmitHandler } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import CouponForm from '../components/CouponForm'
import { useCouponDetail, useUpdateCoupon } from '../hooks/useCoupons'
import { format } from 'date-fns'
import { type Coupon } from '../api/coupon.api'
import EditCouponHeader from '../components/EditCouponPage/EditCouponHeader'
import { couponSchema, type CouponFormValues } from '../schemas/coupon.schema'

interface EditFormProps {
  coupon: Coupon
  onSave: SubmitHandler<CouponFormValues>
  isSaving: boolean
}

function CouponEditForm({ coupon, onSave, isSaving }: EditFormProps) {
  const navigate = useNavigate()

  const methods = useForm<CouponFormValues>({
    resolver: zodResolver(couponSchema),
    defaultValues: {
      code: coupon.code,
      discountType: coupon.discountType,
      discountValue: coupon.discountValue,
      minOrderAmount: coupon.minOrderAmount,
      maxDiscountAmount: coupon.maxDiscountAmount,
      startDate: coupon.startDate ? format(new Date(coupon.startDate), "yyyy-MM-dd'T'HH:mm") : '',
      endDate: coupon.endDate ? format(new Date(coupon.endDate), "yyyy-MM-dd'T'HH:mm") : '',
      usageLimit: coupon.usageLimit,
      isActive: coupon.isActive,
    },
  })

  const { handleSubmit } = methods

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSave)} className="space-y-6">
        <CouponForm />

        <div className="flex items-center justify-end gap-3 pt-6">
          <Button
            type="button"
            variant="ghost"
            className="h-12 px-6 rounded-xl font-bold text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-all"
            onClick={() => navigate('/admin/coupons')}
          >
            <X className="w-4.5 h-4.5 mr-2" />
            Discard
          </Button>
          <Button
            type="submit"
            disabled={isSaving}
            className="h-12 px-8 bg-gray-900 hover:bg-black text-white font-bold rounded-xl shadow-lg shadow-gray-200 transition-all active:scale-[0.98] group"
          >
            <Save className="w-4.5 h-4.5 mr-2 group-hover:animate-bounce" />
            {isSaving ? 'Updating...' : 'Update Coupon'}
          </Button>
        </div>
      </form>
    </FormProvider>
  )
}

export default function EditCouponPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data, isLoading } = useCouponDetail(id)
  const updateMutation = useUpdateCoupon()

  const handleSave = (formData: Partial<Coupon>) => {
    if (!id) return
    updateMutation.mutate(
      { id, data: formData },
      {
        onSuccess: () => navigate('/admin/coupons'),
      }
    )
  }

  if (isLoading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center space-y-4 animate-in fade-in duration-500">
        <div className="p-4 bg-gray-900 rounded-3xl shadow-xl shadow-gray-200">
          <Loader2 className="w-10 h-10 text-white animate-spin" />
        </div>
        <p className="font-bold text-gray-500 tracking-tight">Fetching coupon details...</p>
      </div>
    )
  }

  const coupon = data?.data

  return (
    <div className="max-w-4xl mx-auto pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <EditCouponHeader />

      {coupon ? (
        <CouponEditForm coupon={coupon} onSave={handleSave} isSaving={updateMutation.isPending} />
      ) : (
        <div className="text-center py-20 text-gray-500">Coupon not found</div>
      )}
    </div>
  )
}
