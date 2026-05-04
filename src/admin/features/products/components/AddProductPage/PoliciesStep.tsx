import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Controller } from 'react-hook-form'
import type { UseFormRegister, Control } from 'react-hook-form'
import type { ProductFormValues } from '../../schemas/product.schema'

interface PoliciesStepProps {
  register: UseFormRegister<ProductFormValues>
  control: Control<ProductFormValues>
}

export default function PoliciesStep({ register, control }: PoliciesStepProps) {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-6 rounded-2xl bg-gray-50/50 border border-gray-100 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label className="font-bold text-gray-900">COD Allowed</Label>
              <p className="text-xs text-gray-400 font-medium">
                Enable cash on delivery for this product
              </p>
            </div>
            <Controller
              name="codAllowed"
              control={control}
              render={({ field }) => (
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              )}
            />
          </div>

          <Controller
            name="codAllowed"
            control={control}
            render={({ field: { value } }) =>
              value ? (
                <div className="space-y-2 animate-in slide-in-from-top-2 duration-300">
                  <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
                    COD Extra Charge
                  </Label>
                  <Input
                    type="number"
                    {...register('codExtraCharge', { valueAsNumber: true })}
                    placeholder="0"
                    className="h-10 rounded-xl border-gray-200 bg-white"
                  />
                </div>
              ) : (
                <></>
              )
            }
          />
        </div>
        <div className="p-6 rounded-2xl bg-gray-50/50 border border-gray-100 flex items-center justify-between">
          <div className="space-y-1">
            <Label className="font-bold text-gray-900">Featured by Admin</Label>
            <p className="text-xs text-gray-400 font-medium">Display prime badge on this product</p>
          </div>
          <Controller
            name="addedByAdmin"
            control={control}
            render={({ field }) => (
              <Switch checked={field.value} onCheckedChange={field.onChange} />
            )}
          />
        </div>
      </div>

      <div className="p-8 rounded-2xl border border-dashed border-gray-200 space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <Label className="font-bold text-gray-900">Return Policy</Label>
            <p className="text-xs text-gray-400 font-medium">
              Allow customers to return this product
            </p>
          </div>
          <Controller
            name="returnAllowed"
            control={control}
            render={({ field }) => (
              <Switch checked={field.value} onCheckedChange={field.onChange} />
            )}
          />
        </div>

        <Controller
          name="returnAllowed"
          control={control}
          render={({ field: { value } }) =>
            value ? (
              <div className="space-y-2 animate-in slide-in-from-top-2 duration-300">
                <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  Return Window (Days)
                </Label>
                <Input
                  type="number"
                  {...register('returnDays', { valueAsNumber: true })}
                  className="h-12 rounded-xl border-gray-100 bg-white"
                />
              </div>
            ) : (
              <></>
            )
          }
        />
      </div>
    </div>
  )
}
