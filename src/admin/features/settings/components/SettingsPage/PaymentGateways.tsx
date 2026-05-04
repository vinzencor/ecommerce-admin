import { useFormContext } from 'react-hook-form'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import type { SettingsValues } from '../../schemas/settings.schema'

export default function PaymentGateways() {
  const { register, watch, setValue } = useFormContext<SettingsValues>()

  const razorpayEnabled = watch('payment.razorpayEnabled')
  const stripeEnabled = watch('payment.stripeEnabled')

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      {/* Razorpay Section */}
      <div className="bg-gray-50/50 p-6 rounded-3xl border border-gray-100 space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="font-black text-gray-900">Razorpay</h3>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Available in India / International
            </p>
          </div>
          <Switch
            checked={razorpayEnabled}
            onCheckedChange={(checked) => setValue('payment.razorpayEnabled', checked)}
          />
        </div>

        {razorpayEnabled && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in slide-in-from-top-2 duration-300">
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
                Key ID
              </Label>
              <Input
                {...register('payment.razorpayKeyId')}
                className="h-12 rounded-xl border-gray-100 bg-white shadow-sm focus:ring-2 focus:ring-gray-900/5 transition-all"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
                Key Secret
              </Label>
              <Input
                {...register('payment.razorpayKeySecret')}
                type="password"
                className="h-12 rounded-xl border-gray-100 bg-white shadow-sm focus:ring-2 focus:ring-gray-900/5 transition-all"
              />
            </div>
          </div>
        )}
      </div>

      {/* Stripe Section */}
      <div className="bg-gray-50/50 p-6 rounded-3xl border border-gray-100 space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="font-black text-gray-900">Stripe</h3>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Global Payment Gateway
            </p>
          </div>
          <Switch
            checked={stripeEnabled}
            onCheckedChange={(checked) => setValue('payment.stripeEnabled', checked)}
          />
        </div>

        {stripeEnabled && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in slide-in-from-top-2 duration-300">
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
                Publishable Key
              </Label>
              <Input
                {...register('payment.stripePublishableKey')}
                className="h-12 rounded-xl border-gray-100 bg-white shadow-sm focus:ring-2 focus:ring-gray-900/5 transition-all"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
                Secret Key
              </Label>
              <Input
                {...register('payment.stripeSecretKey')}
                type="password"
                className="h-12 rounded-xl border-gray-100 bg-white shadow-sm focus:ring-2 focus:ring-gray-900/5 transition-all"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
