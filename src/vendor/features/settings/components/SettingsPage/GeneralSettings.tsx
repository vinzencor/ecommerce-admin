import { useFormContext } from 'react-hook-form'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import type { VendorSettingsValues } from '../../schemas/settings.schema'

export default function GeneralSettings() {
  const {
    register,
    formState: { errors },
  } = useFormContext<VendorSettingsValues>()

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="space-y-6">
        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">
          Store Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">
              Store Name
            </Label>
            <Input
              {...register('general.storeName')}
              placeholder="e.g. Tech Electro Store"
              className="h-12 rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-bold"
            />
            {errors.general?.storeName && (
              <p className="text-rose-500 text-[10px] font-black uppercase tracking-widest mt-1 ml-1">
                {errors.general.storeName.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">
              Contact Email
            </Label>
            <Input
              {...register('general.contactEmail')}
              placeholder="store@example.com"
              className="h-12 rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-bold"
            />
            {errors.general?.contactEmail && (
              <p className="text-rose-500 text-[10px] font-black uppercase tracking-widest mt-1 ml-1">
                {errors.general.contactEmail.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">
              Contact Phone
            </Label>
            <Input
              {...register('general.contactPhone')}
              placeholder="+91 98765 43210"
              className="h-12 rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-bold"
            />
            {errors.general?.contactPhone && (
              <p className="text-rose-500 text-[10px] font-black uppercase tracking-widest mt-1 ml-1">
                {errors.general.contactPhone.message}
              </p>
            )}
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">
              Store Description
            </Label>
            <Textarea
              {...register('general.storeDescription')}
              placeholder="Tell customers about your store..."
              className="min-h-[120px] rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-medium resize-none p-4"
            />
            {errors.general?.storeDescription && (
              <p className="text-rose-500 text-[10px] font-black uppercase tracking-widest mt-1 ml-1">
                {errors.general.storeDescription.message}
              </p>
            )}
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">
              Physical Address
            </Label>
            <Input
              {...register('general.address')}
              placeholder="123 tech Street, Bangalore..."
              className="h-12 rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-bold"
            />
            {errors.general?.address && (
              <p className="text-rose-500 text-[10px] font-black uppercase tracking-widest mt-1 ml-1">
                {errors.general.address.message}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
