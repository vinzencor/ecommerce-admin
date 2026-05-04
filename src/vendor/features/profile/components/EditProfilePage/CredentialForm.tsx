import { useFormContext, Controller } from 'react-hook-form'
import { ShieldCheck, Landmark } from 'lucide-react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import type { VendorProfileValues } from '../../schemas/profile.schema'

export default function CredentialForm() {
  const {
    control,
    formState: { errors },
  } = useFormContext<VendorProfileValues>()

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      <section className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-8">
        <div className="flex items-center gap-3 text-gray-900">
          <div className="p-2.5 bg-gray-50 rounded-xl">
            <ShieldCheck size={20} />
          </div>
          <h3 className="text-xl font-bold">Business Credentials</h3>
        </div>
        <div className="space-y-4 text-xs font-bold">
          <div className="space-y-2">
            <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
              GST Number
            </Label>
            <Controller
              name="gstNumber"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  placeholder="15-digit GSTIN"
                  className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all font-bold uppercase"
                />
              )}
            />
            {errors.gstNumber && (
              <p className="text-red-500 text-[10px] font-bold ml-1">{errors.gstNumber.message}</p>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-8">
        <div className="flex items-center gap-3 text-gray-900">
          <div className="p-2.5 bg-gray-50 rounded-xl">
            <Landmark size={20} />
          </div>
          <h3 className="text-xl font-bold">Bank Details</h3>
        </div>
        <div className="space-y-6">
          <div className="space-y-2">
            <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
              Bank Name
            </Label>
            <Controller
              name="bankName"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all font-bold"
                />
              )}
            />
            {errors.bankName && (
              <p className="text-red-500 text-[10px] font-bold ml-1">{errors.bankName.message}</p>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
                A/C Number
              </Label>
              <Controller
                name="bankAccountNumber"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all font-bold"
                  />
                )}
              />
              {errors.bankAccountNumber && (
                <p className="text-red-500 text-[10px] font-bold ml-1">
                  {errors.bankAccountNumber.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
                IFSC Code
              </Label>
              <Controller
                name="bankIfsCode"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all font-bold uppercase"
                  />
                )}
              />
              {errors.bankIfsCode && (
                <p className="text-red-500 text-[10px] font-bold ml-1">
                  {errors.bankIfsCode.message}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
