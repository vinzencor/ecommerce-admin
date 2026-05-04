import { useFormContext, Controller } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Card } from '@/components/ui/card'
import type { OfferFormData } from './OfferForm'

export default function OfferDetailsSection() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<OfferFormData>()

  // Format datetime correctly for the native input type="datetime-local"
  // Format needed: YYYY-MM-DDThh:mm
  const formatForInput = (isoString: string) => {
    if (!isoString) return ''
    try {
      const date = new Date(isoString)
      const tzOffset = date.getTimezoneOffset() * 60000
      const localISOTime = new Date(date.getTime() - tzOffset).toISOString().slice(0, 16)
      return localISOTime
    } catch {
      return ''
    }
  }

  return (
    <Card className="p-8 rounded-3xl border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] bg-white/80 backdrop-blur-xl">
      <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">Offer Details</h3>
      <div className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="title" className="text-sm font-bold text-gray-700 ml-1">
            Offer Title <span className="text-red-500">*</span>
          </Label>
          <Input
            id="title"
            placeholder="e.g. Summer Mobile Sale"
            className={`h-12 rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-medium ${
              errors.title ? 'border-red-500 ring-4 ring-red-500/10' : ''
            }`}
            {...register('title')}
          />
          {errors.title && (
            <span className="text-red-500 text-xs ml-1">{errors.title.message}</span>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="description" className="text-sm font-bold text-gray-700 ml-1">
            Description
          </Label>
          <Textarea
            id="description"
            placeholder="e.g. 10% off on selected mobiles"
            className="min-h-25 rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-medium resize-none p-4"
            {...register('description')}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label className="text-sm font-bold text-gray-700 ml-1">
              Discount Type <span className="text-red-500">*</span>
            </Label>
            <Controller
              name="discountType"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="h-12 min-h-12 w-full rounded-xl bg-gray-50/50 border-gray-200 font-medium focus:ring-gray-900/5 transition-colors">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border-gray-100 shadow-xl">
                    <SelectItem value="PERCENTAGE" className="rounded-xl font-medium px-3 py-2.5">
                      Percentage (%)
                    </SelectItem>
                    <SelectItem value="FLAT" className="rounded-xl font-medium px-3 py-2.5">
                      Flat Amount ($)
                    </SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="discountValue" className="text-sm font-bold text-gray-700 ml-1">
              Discount Value <span className="text-red-500">*</span>
            </Label>
            <Input
              id="discountValue"
              type="number"
              className={`h-12 rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-medium ${
                errors.discountValue ? 'border-red-500 ring-4 ring-red-500/10' : ''
              }`}
              {...register('discountValue', { valueAsNumber: true })}
            />
            {errors.discountValue && (
              <span className="text-red-500 text-xs ml-1">{errors.discountValue.message}</span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="startDate" className="text-sm font-bold text-gray-700 ml-1">
              Start Date <span className="text-red-500">*</span>
            </Label>
            <Controller
              name="startDate"
              control={control}
              render={({ field }) => (
                <Input
                  id="startDate"
                  type="datetime-local"
                  className={`h-12 rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-medium ${
                    errors.startDate ? 'border-red-500 ring-4 ring-red-500/10' : ''
                  }`}
                  value={formatForInput(field.value)}
                  onChange={(e) => {
                    const d = new Date(e.target.value)
                    field.onChange(isNaN(d.getTime()) ? '' : d.toISOString())
                  }}
                />
              )}
            />
            {errors.startDate && (
              <span className="text-red-500 text-xs ml-1">{errors.startDate.message}</span>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="endDate" className="text-sm font-bold text-gray-700 ml-1">
              End Date <span className="text-red-500">*</span>
            </Label>
            <Controller
              name="endDate"
              control={control}
              render={({ field }) => (
                <Input
                  id="endDate"
                  type="datetime-local"
                  className={`h-12 rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-medium ${
                    errors.endDate ? 'border-red-500 ring-4 ring-red-500/10' : ''
                  }`}
                  value={formatForInput(field.value)}
                  onChange={(e) => {
                    const d = new Date(e.target.value)
                    field.onChange(isNaN(d.getTime()) ? '' : d.toISOString())
                  }}
                />
              )}
            />
            {errors.endDate && (
              <span className="text-red-500 text-xs ml-1">{errors.endDate.message}</span>
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}
