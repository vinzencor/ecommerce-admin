import { useFormContext } from 'react-hook-form'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Calendar } from 'lucide-react'
import type { CouponFormValues } from '../../schemas/coupon.schema'

export default function ValiditySection() {
  const {
    register,
    formState: { errors },
  } = useFormContext<CouponFormValues>()

  return (
    <Card className="border-gray-100 shadow-sm rounded-3xl overflow-hidden">
      <CardHeader className="bg-gray-50/50 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-xl">
            <Calendar className="w-5 h-5 text-white" />
          </div>
          <div>
            <CardTitle className="text-xl font-bold">Validity Period</CardTitle>
            <CardDescription>When this coupon will be active</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <div className="space-y-2">
          <Label className="text-sm font-bold text-gray-700 ml-1">Start Date</Label>
          <Input
            type="datetime-local"
            className={`h-12 rounded-xl bg-gray-50/50 border-gray-200 ${
              errors.startDate ? 'border-red-500 ring-4 ring-red-500/10' : ''
            }`}
            {...register('startDate')}
          />
          {errors.startDate && (
            <span className="text-red-500 text-xs ml-1 font-medium">
              {errors.startDate.message}
            </span>
          )}
        </div>
        <div className="space-y-2">
          <Label className="text-sm font-bold text-gray-700 ml-1">End Date</Label>
          <Input
            type="datetime-local"
            className={`h-12 rounded-xl bg-gray-50/50 border-gray-200 ${
              errors.endDate ? 'border-red-500 ring-4 ring-red-500/10' : ''
            }`}
            {...register('endDate')}
          />
          {errors.endDate && (
            <span className="text-red-500 text-xs ml-1 font-medium">{errors.endDate.message}</span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
