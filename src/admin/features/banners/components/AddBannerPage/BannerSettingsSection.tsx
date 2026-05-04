import { useFormContext, Controller } from 'react-hook-form'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Card } from '@/components/ui/card'
import type { BannerFormValues } from '../../schemas/banner.schema'

export default function BannerSettingsSection() {
  const { control } = useFormContext<BannerFormValues>()

  return (
    <Card className="p-8 rounded-3xl border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] bg-white/80 backdrop-blur-xl">
      <h3 className="font-bold text-gray-900 mb-6">Settings</h3>

      <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50/50 border border-gray-100">
        <div className="space-y-0.5">
          <Label className="text-sm font-bold text-gray-700">Banner Status</Label>
          <p className="text-xs text-gray-500 font-medium">Visible to customers</p>
        </div>
        <Controller
          name="isActive"
          control={control}
          render={({ field }) => (
            <Switch
              checked={field.value}
              onCheckedChange={field.onChange}
              className="data-[state=checked]:bg-gray-900"
            />
          )}
        />
      </div>
    </Card>
  )
}
