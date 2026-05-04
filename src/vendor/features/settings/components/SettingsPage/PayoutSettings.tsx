import { useFormContext } from 'react-hook-form'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import type { VendorSettingsValues } from '../../schemas/settings.schema'
import { Building2, Landmark } from 'lucide-react'

export default function PayoutSettings() {
  const {
    register,
    formState: { errors },
  } = useFormContext<VendorSettingsValues>()

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="space-y-6">
        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 flex items-center">
          <Landmark className="mr-2 text-emerald-500" size={14} />
          Settlement Destination
        </h3>
        <p className="text-xs text-gray-400 font-bold max-w-xl leading-relaxed">
          Ensure your bank details are accurate to avoid delays in receiving payouts. Any changes
          here might require additional verification.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">
              Account Holder Name
            </Label>
            <Input
              {...register('payout.accountName')}
              placeholder="Full name as per bank record"
              className="h-12 rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-bold"
            />
            {errors.payout?.accountName && (
              <p className="text-rose-500 text-[10px] font-black uppercase tracking-widest mt-1 ml-1">
                {errors.payout.accountName.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">
              Bank Name
            </Label>
            <div className="relative">
              <Building2
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={16}
              />
              <Input
                {...register('payout.bankName')}
                placeholder="e.g. HDFC Bank"
                className="h-12 pl-12 rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-bold"
              />
            </div>
            {errors.payout?.bankName && (
              <p className="text-rose-500 text-[10px] font-black uppercase tracking-widest mt-1 ml-1">
                {errors.payout.bankName.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">
              Account Number
            </Label>
            <Input
              {...register('payout.accountNumber')}
              placeholder="Bank account number"
              className="h-12 rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-bold tabular-nums"
            />
            {errors.payout?.accountNumber && (
              <p className="text-rose-500 text-[10px] font-black uppercase tracking-widest mt-1 ml-1">
                {errors.payout.accountNumber.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">
              IFSC Code
            </Label>
            <Input
              {...register('payout.ifsc')}
              placeholder="e.g. HDFC0001234"
              className="h-12 rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-bold uppercase"
            />
            {errors.payout?.ifsc && (
              <p className="text-rose-500 text-[10px] font-black uppercase tracking-widest mt-1 ml-1">
                {errors.payout.ifsc.message}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
