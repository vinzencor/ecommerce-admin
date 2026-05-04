import { useFormContext, Controller } from 'react-hook-form'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import type { OfferFormData } from './OfferForm'

export default function OfferSettingsSection() {
  const { control } = useFormContext<OfferFormData>()

  return (
    <Card className="p-8 rounded-3xl border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] bg-white/80 backdrop-blur-xl">
      <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">Settings</h3>
      <div className="space-y-6">
        <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50/50 border border-gray-100 transition-all hover:bg-gray-50">
          <div className="space-y-0.5">
            <Label className="font-bold text-gray-900 cursor-pointer">Active Status</Label>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tight">
              Enable Campaign
            </p>
          </div>
          <Controller
            name="isActive"
            control={control}
            render={({ field }) => (
              <Switch
                checked={field.value}
                onCheckedChange={field.onChange}
                className="data-[state=checked]:bg-green-500"
              />
            )}
          />
        </div>
      </div>
    </Card>
  )
}
