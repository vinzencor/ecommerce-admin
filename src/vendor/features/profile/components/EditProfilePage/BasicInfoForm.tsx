import { useFormContext, Controller } from 'react-hook-form'
import { Store } from 'lucide-react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import type { VendorProfileValues } from '../../schemas/profile.schema'

export default function BasicInfoForm() {
  const {
    control,
    formState: { errors },
  } = useFormContext<VendorProfileValues>()

  return (
    <section className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-8">
      <div className="flex items-center gap-3 text-gray-900">
        <div className="p-2.5 bg-gray-50 rounded-xl">
          <Store size={20} />
        </div>
        <h3 className="text-xl font-bold">Basic Information</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
            Store Name
          </Label>
          <Controller
            name="storeName"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                placeholder="Enter store name"
                className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all font-bold"
              />
            )}
          />
          {errors.storeName && (
            <p className="text-red-500 text-[10px] font-bold ml-1">{errors.storeName.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
            Store Category
          </Label>
          <Controller
            name="category"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                placeholder="e.g. Electronics, Fashion"
                className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all font-bold"
              />
            )}
          />
          {errors.category && (
            <p className="text-red-500 text-[10px] font-bold ml-1">{errors.category.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
            Owner Name
          </Label>
          <Controller
            name="ownerName"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                placeholder="Full name"
                className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all font-bold"
              />
            )}
          />
          {errors.ownerName && (
            <p className="text-red-500 text-[10px] font-bold ml-1">{errors.ownerName.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
            Contact Phone
          </Label>
          <Controller
            name="phone"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                placeholder="Primary contact number"
                className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all font-bold"
              />
            )}
          />
          {errors.phone && (
            <p className="text-red-500 text-[10px] font-bold ml-1">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
          Business Address
        </Label>
        <Controller
          name="address"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              placeholder="Full business address"
              className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all font-bold"
            />
          )}
        />
        {errors.address && (
          <p className="text-red-500 text-[10px] font-bold ml-1">{errors.address.message}</p>
        )}
      </div>
    </section>
  )
}
