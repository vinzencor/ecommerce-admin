import { useForm, Controller } from 'react-hook-form'
import type { SubmitHandler } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Loader2, Save, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import type { Reward } from '../../api/reward.api'

import { rewardSchema } from '../../schemas/reward.schema'
import type { RewardFormValues } from '../../schemas/reward.schema'

interface RewardFormProps {
  initialData?: Reward
  onSubmit: SubmitHandler<RewardFormValues>
  isLoading?: boolean
}

export default function RewardForm({ initialData, onSubmit, isLoading }: RewardFormProps) {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RewardFormValues>({
    resolver: zodResolver(rewardSchema),
    defaultValues: initialData
      ? {
          name: initialData.name,
          type: initialData.type,
          value: String(initialData.value),
          probability: initialData.probability,
          isActive: initialData.isActive,
        }
      : {
          name: '',
          type: 'Coupon',
          value: '',
          probability: 0,
          isActive: true,
        },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <Card className="bg-white/80 backdrop-blur-xl border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] rounded-3xl overflow-hidden">
        <CardContent className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-gray-700 font-bold ml-1">Reward Name</Label>
              <Input
                placeholder="e.g. 10% OFF"
                className={`h-12 rounded-xl bg-gray-50/50 border-gray-100 focus:bg-white transition-all font-medium ${
                  errors.name ? 'border-red-500 ring-2 ring-red-500/10' : ''
                }`}
                {...register('name')}
              />
              {errors.name && (
                <span className="text-red-500 text-xs ml-1 font-medium">{errors.name.message}</span>
              )}
            </div>

            <div className="space-y-2">
              <Label className="text-gray-700 font-bold ml-1">Reward Type</Label>
              <select
                className={`w-full h-12 rounded-xl border bg-gray-50/50 px-3 py-2 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-gray-900/5 transition-all ${
                  errors.type ? 'border-red-500 ring-4 ring-red-500/10' : 'border-gray-100'
                }`}
                {...register('type')}
              >
                <option value="Coupon">Coupon</option>
                <option value="Wallet">Wallet</option>
                <option value="Product">Product</option>
                <option value="None">None (Try Again)</option>
              </select>
              {errors.type && (
                <span className="text-red-500 text-xs ml-1 font-medium">{errors.type.message}</span>
              )}
            </div>

            <div className="space-y-2">
              <Label className="text-gray-700 font-bold ml-1">Value (Coupon Code / Amount)</Label>
              <Input
                placeholder="e.g. SAVE10 or 50"
                className={`h-12 rounded-xl bg-gray-50/50 border-gray-100 focus:bg-white transition-all font-medium ${
                  errors.value ? 'border-red-500 ring-2 ring-red-500/10' : ''
                }`}
                {...register('value')}
              />
              {errors.value && (
                <span className="text-red-500 text-xs ml-1 font-medium">
                  {errors.value.message}
                </span>
              )}
            </div>

            <div className="space-y-2">
              <Label className="text-gray-700 font-bold ml-1">Probability (%)</Label>
              <Input
                type="number"
                placeholder="0-100"
                className={`h-12 rounded-xl bg-gray-50/50 border-gray-100 focus:bg-white transition-all font-medium ${
                  errors.probability ? 'border-red-500 ring-2 ring-red-500/10' : ''
                }`}
                {...register('probability', { valueAsNumber: true })}
              />
              {errors.probability && (
                <span className="text-red-500 text-xs ml-1 font-medium">
                  {errors.probability.message}
                </span>
              )}
            </div>

            <div className="flex flex-row items-center justify-between rounded-xl border border-gray-100 bg-gray-50/30 p-4 col-span-full">
              <div className="space-y-0.5">
                <Label className="text-gray-700 font-bold text-base">Active Status</Label>
                <p className="text-gray-500 text-sm font-medium">
                  Whether this reward is currently active in the pool
                </p>
              </div>
              <Controller
                name="isActive"
                control={control}
                render={({ field }) => (
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    disabled={isLoading}
                    className="data-[state=checked]:bg-green-500"
                  />
                )}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-end gap-4">
        <Button
          type="button"
          variant="ghost"
          onClick={() => navigate('/admin/rewards')}
          disabled={isLoading}
          className="h-12 px-8 rounded-xl font-bold text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all disabled:opacity-50"
        >
          <X className="w-5 h-5 mr-2" />
          Cancel
        </Button>

        <Button
          type="submit"
          disabled={isLoading}
          className="h-12 px-10 rounded-xl bg-gray-900 hover:bg-black text-white font-bold shadow-[0_8px_20px_rgba(0,0,0,0.15)] transition-all active:scale-[0.98]"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="w-5 h-5 mr-2" />
              {initialData ? 'Update Reward' : 'Create Reward'}
            </>
          )}
        </Button>
      </div>
    </form>
  )
}
