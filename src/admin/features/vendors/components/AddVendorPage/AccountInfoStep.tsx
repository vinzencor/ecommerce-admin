import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import type { UseFormRegister, FieldErrors } from 'react-hook-form'
import type { VendorFormValues } from '../../schemas/vendor.schema'

interface AccountInfoStepProps {
  register: UseFormRegister<VendorFormValues>
  errors: FieldErrors<VendorFormValues>
}

export default function AccountInfoStep({ register, errors }: AccountInfoStepProps) {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div className="space-y-2">
          <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
            Full Name
          </Label>
          <Input
            {...register('name')}
            placeholder="e.g. John Doe"
            className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
          />
          {errors.name && (
            <p className="text-red-500 text-[10px] font-bold uppercase">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
            Email Address
          </Label>
          <Input
            {...register('email')}
            type="email"
            placeholder="e.g. vendor@store.com"
            className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
          />
          {errors.email && (
            <p className="text-red-500 text-[10px] font-bold uppercase">{errors.email.message}</p>
          )}
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
            Phone Number
          </Label>
          <Input
            {...register('phone')}
            placeholder="e.g. 9876543210"
            className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
          />
          {errors.phone && (
            <p className="text-red-500 text-[10px] font-bold uppercase">{errors.phone.message}</p>
          )}
        </div>
        {/* Alternative Phone */}
        <div className="space-y-2">
          <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
            Alternative Phone <span className="text-gray-200 lowercase">(Optional)</span>
          </Label>
          <Input
            {...register('alternativePhone')}
            placeholder="e.g. 9876543210"
            className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
          />
          {errors.alternativePhone && (
            <p className="text-red-500 text-[10px] font-bold uppercase">
              {errors.alternativePhone.message}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
