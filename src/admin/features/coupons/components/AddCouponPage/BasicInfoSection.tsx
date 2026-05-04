import { useFormContext, Controller } from 'react-hook-form'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Percent, Banknote, Clock, Tag, Sparkles } from 'lucide-react'
import type { CouponFormValues } from '../../schemas/coupon.schema'

export default function BasicInfoSection() {
  const {
    register,
    control,
    watch,
    formState: { errors },
  } = useFormContext<CouponFormValues>()

  const discountType = watch('discountType')
  const isActive = watch('isActive')

  return (
    <Card className="border-gray-100 shadow-sm rounded-3xl overflow-hidden">
      <CardHeader className="bg-gray-50/50 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gray-900 rounded-xl">
            <Tag className="w-5 h-5 text-white" />
          </div>
          <div>
            <CardTitle className="text-xl font-bold">Coupon Details</CardTitle>
            <CardDescription>Basic information about your coupon</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="space-y-2">
          <Label className="text-sm font-bold text-gray-700 ml-1">Coupon Code</Label>
          <div className="relative group/input">
            <Sparkles
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-gray-900 transition-colors"
              size={18}
            />
            <Input
              placeholder="SAVE50"
              className={`pl-12 h-12 rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white transition-all uppercase ${
                errors.code ? 'border-red-500 ring-4 ring-red-500/10' : ''
              }`}
              {...register('code', {
                onChange: (e) => {
                  e.target.value = e.target.value.toUpperCase()
                },
              })}
            />
          </div>
          {errors.code && (
            <span className="text-red-500 text-xs ml-1 font-medium">{errors.code.message}</span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-sm font-bold text-gray-700 ml-1">Discount Type</Label>
            <Controller
              name="discountType"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="h-12 rounded-xl bg-gray-50/50 border-gray-200">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="PERCENTAGE">Percentage (%)</SelectItem>
                    <SelectItem value="FLAT">Flat Amount (₹)</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-bold text-gray-700 ml-1">Discount Value</Label>
            <div className="relative group/input">
              {discountType === 'PERCENTAGE' ? (
                <Percent
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-gray-900 transition-colors"
                  size={18}
                />
              ) : (
                <Banknote
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-gray-900 transition-colors"
                  size={18}
                />
              )}
              <Input
                type="number"
                placeholder="0"
                className={`pl-12 h-12 rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white transition-all ${
                  errors.discountValue ? 'border-red-500 ring-4 ring-red-500/10' : ''
                }`}
                {...register('discountValue', { valueAsNumber: true })}
              />
            </div>
            {errors.discountValue && (
              <span className="text-red-500 text-xs ml-1 font-medium">
                {errors.discountValue.message}
              </span>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-bold text-gray-700 ml-1">Limit & Status</Label>
          <div className="bg-gray-50/50 p-4 rounded-xl border border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-lg shadow-sm">
                <Clock size={16} className="text-gray-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Total Usage Limit</p>
                <p className="text-xs text-gray-500">Maximum times this coupon can be used</p>
              </div>
            </div>
            <Input
              type="number"
              placeholder="No limit"
              className={`w-24 h-10 rounded-lg border-gray-200 ${
                errors.usageLimit ? 'border-red-500 ring-4 ring-red-500/10' : ''
              }`}
              {...register('usageLimit', { valueAsNumber: true })}
            />
          </div>
          {errors.usageLimit && (
            <span className="text-red-500 text-xs ml-1 font-medium">
              {errors.usageLimit.message}
            </span>
          )}

          <div className="bg-gray-50/50 p-4 rounded-xl border border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-lg shadow-sm">
                <div
                  className={`w-2 h-2 rounded-full ${isActive ? 'bg-green-500 animate-pulse' : 'bg-gray-300'}`}
                />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Active Status</p>
                <p className="text-xs text-gray-500">Enable or disable this coupon</p>
              </div>
            </div>
            <Controller
              name="isActive"
              control={control}
              render={({ field }) => (
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  className="data-[state=checked]:bg-gray-900"
                />
              )}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
