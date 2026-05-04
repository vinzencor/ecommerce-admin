import { useNavigate } from 'react-router-dom'
import { Save, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useForm, FormProvider, type SubmitHandler } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import AddCouponHeader from '../components/AddCouponPage/AddCouponHeader'
import CouponForm from '../components/CouponForm'
import { useCreateCoupon } from '../hooks/useCoupons'
import { couponSchema, type CouponFormValues } from '../schemas/coupon.schema'

export default function AddCouponPage() {
  const navigate = useNavigate()
  const createMutation = useCreateCoupon()

  const methods = useForm<CouponFormValues>({
    resolver: zodResolver(couponSchema),
    defaultValues: {
      code: '',
      discountType: 'PERCENTAGE',
      discountValue: 0,
      minOrderAmount: null,
      maxDiscountAmount: null,
      startDate: '',
      endDate: '',
      usageLimit: null,
      isActive: true,
    },
  })

  const { handleSubmit } = methods

  const onSubmit: SubmitHandler<CouponFormValues> = (data) => {
    createMutation.mutate(data, {
      onSuccess: () => navigate('/admin/coupons'),
    })
  }

  return (
    <div className="max-w-4xl mx-auto pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <AddCouponHeader />

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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
              disabled={createMutation.isPending}
              className="h-12 px-8 bg-gray-900 hover:bg-black text-white font-bold rounded-xl shadow-lg shadow-gray-200 transition-all active:scale-[0.98] group"
            >
              <Save className="w-4.5 h-4.5 mr-2 group-hover:animate-bounce" />
              {createMutation.isPending ? 'Saving...' : 'Save Coupon'}
            </Button>
          </div>
        </form>
      </FormProvider>
    </div>
  )
}
