import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import type { UseFormRegister, FieldErrors } from 'react-hook-form'
import type { VendorFormValues } from '../../schemas/vendor.schema'

interface BusinessDetailsStepProps {
  register: UseFormRegister<VendorFormValues>
  errors: FieldErrors<VendorFormValues>
}

export default function BusinessDetailsStep({ register, errors }: BusinessDetailsStepProps) {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Business Name */}
        <div className="space-y-2">
          <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
            Business Name
          </Label>
          <Input
            {...register('BusinessName')}
            placeholder="e.g. Acme Store Pvt Ltd"
            className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
          />
          {errors.BusinessName && (
            <p className="text-red-500 text-[10px] font-bold uppercase">
              {errors.BusinessName.message}
            </p>
          )}
        </div>

        {/* GST Number */}
        <div className="space-y-2">
          <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
            GST Number
          </Label>
          <Input
            {...register('GSTNumber')}
            placeholder="e.g. 22AAAAA0000A1Z5"
            className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
          />
          {errors.GSTNumber && (
            <p className="text-red-500 text-[10px] font-bold uppercase">
              {errors.GSTNumber.message}
            </p>
          )}
        </div>

        {/* Business Address */}
        <div className="space-y-2 md:col-span-2">
          <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
            Business Address
          </Label>
          <Textarea
            {...register('BusinessAddress')}
            placeholder="Full business address..."
            className="min-h-32 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all resize-none"
          />
          {errors.BusinessAddress && (
            <p className="text-red-500 text-[10px] font-bold uppercase">
              {errors.BusinessAddress.message}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
