import { useFormContext, useFieldArray } from 'react-hook-form'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { Truck, MapPin, Plus, Trash2, ShieldCheck, Globe } from 'lucide-react'
import type { SettingsValues } from '../../schemas/settings.schema'

export default function ShippingSettings() {
  const { register, control, watch, setValue } = useFormContext<SettingsValues>()

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'shipping.zones',
  })

  const shippingEnabled = watch('shipping.shippingEnabled')
  const delhiveryEnabled = watch('shipping.carrierIntegrations.delhiveryEnabled')
  const shiprocketEnabled = watch('shipping.carrierIntegrations.shiprocketEnabled')

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500 pb-10">
      {/* Master Toggle */}
      <div className="flex items-center justify-between p-6 bg-blue-50/50 rounded-2xl border border-blue-100/50">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Truck className="text-blue-600" size={20} />
            <h3 className="font-black text-gray-900 uppercase tracking-tight">
              Master Shipping Toggle
            </h3>
          </div>
          <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">
            Enable or disable platform-wide shipping calculations
          </p>
        </div>
        <Switch
          checked={shippingEnabled}
          onCheckedChange={(checked) => {
            setValue('shipping.shippingEnabled', checked)
          }}
        />
      </div>

      {shippingEnabled && (
        <>
          {/* Global Rates */}
          <div className="space-y-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
              <Globe size={14} /> Global Rates
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  Default Shipping Rate (₹)
                </Label>
                <Input
                  type="number"
                  {...register('shipping.defaultShippingRate', { valueAsNumber: true })}
                  className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all font-bold"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  Free Shipping Threshold (₹)
                </Label>
                <Input
                  type="number"
                  {...register('shipping.freeShippingThreshold', { valueAsNumber: true })}
                  className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all font-bold"
                />
              </div>
            </div>
          </div>

          {/* Shipping Zones */}
          <div className="space-y-6 pt-6 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
                <MapPin size={14} /> Shipping Zones
              </h3>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  append({ id: Math.random().toString(), name: '', pinCodes: '', rate: 0 })
                }
                className="rounded-xl font-bold border-gray-100 text-blue-600 hover:bg-blue-50"
              >
                <Plus size={16} className="mr-2" /> Add Zone
              </Button>
            </div>

            <div className="space-y-4">
              {fields.map((field, index) => (
                <div
                  key={field.id}
                  className="p-6 rounded-2xl border border-gray-100 bg-white shadow-sm space-y-4 relative group"
                >
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => remove(index)}
                    className="absolute top-4 right-4 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Trash2 size={18} />
                  </Button>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                        Zone Name
                      </Label>
                      <Input
                        {...register(`shipping.zones.${index}.name` as const)}
                        placeholder="e.g. South India"
                        className="h-10 rounded-lg border-gray-100 bg-gray-50/30 font-bold"
                      />
                    </div>
                    <div className="space-y-2 md:col-span-1">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                        Shipping Rate (₹)
                      </Label>
                      <Input
                        type="number"
                        {...register(`shipping.zones.${index}.rate` as const, {
                          valueAsNumber: true,
                        })}
                        className="h-10 rounded-lg border-gray-100 bg-gray-50/30 font-bold"
                      />
                    </div>
                    <div className="space-y-2 md:col-span-3">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                        PIN Codes (Comma separated or * for all)
                      </Label>
                      <Input
                        {...register(`shipping.zones.${index}.pinCodes` as const)}
                        placeholder="400001, 400002..."
                        className="h-10 rounded-lg border-gray-100 bg-gray-50/30 font-bold"
                      />
                    </div>
                  </div>
                </div>
              ))}
              {fields.length === 0 && (
                <div className="text-center p-10 border-2 border-dashed border-gray-100 rounded-3xl">
                  <p className="text-gray-400 font-bold text-sm uppercase tracking-widest">
                    No custom zones defined. Using global rates.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Carrier Integrations */}
          <div className="space-y-6 pt-6 border-t border-gray-100">
            <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
              <ShieldCheck size={14} /> Carrier Integrations
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Delhivery */}
              <div
                className={`p-6 rounded-3xl border-2 transition-all ${delhiveryEnabled ? 'border-blue-100 bg-blue-50/20' : 'border-gray-50 bg-gray-50/30 grayscale opacity-60'}`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="h-10 w-32 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center p-2">
                    <span className="font-black text-xs text-blue-900 tracking-tighter uppercase italic">
                      Delhivery
                    </span>
                  </div>
                  <Switch
                    checked={delhiveryEnabled}
                    onCheckedChange={(checked) => {
                      setValue('shipping.carrierIntegrations.delhiveryEnabled', checked)
                    }}
                  />
                </div>
                {delhiveryEnabled && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                        API Key
                      </Label>
                      <Input
                        type="password"
                        {...register('shipping.carrierIntegrations.delhiveryApiKey')}
                        className="h-10 rounded-lg border-blue-100 focus:ring-blue-100"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Shiprocket */}
              <div
                className={`p-6 rounded-3xl border-2 transition-all ${shiprocketEnabled ? 'border-purple-100 bg-purple-50/20' : 'border-gray-50 bg-gray-50/30 grayscale opacity-60'}`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="h-10 w-32 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center p-2">
                    <span className="font-black text-xs text-purple-900 tracking-tighter uppercase italic">
                      Shiprocket
                    </span>
                  </div>
                  <Switch
                    checked={shiprocketEnabled}
                    onCheckedChange={(checked) => {
                      setValue('shipping.carrierIntegrations.shiprocketEnabled', checked)
                    }}
                  />
                </div>
                {shiprocketEnabled && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                        Email Address
                      </Label>
                      <Input
                        {...register('shipping.carrierIntegrations.shiprocketEmail')}
                        className="h-10 rounded-lg border-purple-100 focus:ring-purple-100"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                        Password
                      </Label>
                      <Input
                        type="password"
                        {...register('shipping.carrierIntegrations.shiprocketPassword')}
                        className="h-10 rounded-lg border-purple-100 focus:ring-purple-100"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
