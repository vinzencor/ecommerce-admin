import { useFormContext } from 'react-hook-form'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Banknote } from 'lucide-react'
import type { CouponFormValues } from '../../schemas/coupon.schema'

export default function RestrictionsSection() {
  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext<CouponFormValues>()

  const discountType = watch('discountType')

  return (
    <Card className="border-gray-100 shadow-sm rounded-3xl overflow-hidden">
      <CardHeader className="bg-gray-50/50 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-orange-500 rounded-xl">
            <Banknote className="w-5 h-5 text-white" />
          </div>
          <div>
            <CardTitle className="text-xl font-bold">Usage Restrictions</CardTitle>
            <CardDescription>Set minimum and maximum amounts</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <div className="space-y-2">
          <Label className="text-sm font-bold text-gray-700 ml-1">Minimum Order Amount (₹)</Label>
          <Input
            type="number"
            placeholder="0"
            className={`h-12 rounded-xl bg-gray-50/50 border-gray-200 ${
              errors.minOrderAmount ? 'border-red-500 ring-4 ring-red-500/10' : ''
            }`}
            {...register('minOrderAmount', { valueAsNumber: true })}
          />
          {errors.minOrderAmount && (
            <span className="text-red-500 text-xs ml-1 font-medium">
              {errors.minOrderAmount.message}
            </span>
          )}
        </div>
        {discountType === 'PERCENTAGE' && (
          <div className="space-y-2">
            <Label className="text-sm font-bold text-gray-700 ml-1">Maximum Discount (₹)</Label>
            <Input
              type="number"
              placeholder="No limit"
              className={`h-12 rounded-xl bg-gray-50/50 border-gray-200 ${
                errors.maxDiscountAmount ? 'border-red-500 ring-4 ring-red-500/10' : ''
              }`}
              {...register('maxDiscountAmount', { valueAsNumber: true })}
            />
            {errors.maxDiscountAmount && (
              <span className="text-red-500 text-xs ml-1 font-medium">
                {errors.maxDiscountAmount.message}
              </span>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
