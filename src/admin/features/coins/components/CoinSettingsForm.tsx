import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Loader2, Save, Coins, IndianRupee, Info, Users } from 'lucide-react'
import { coinRewardSchema } from '../schemas/coin.schema'
import type { CoinRewardFormValues } from '../schemas/coin.schema'
import type { CoinRewardSettings } from '../api/coin.api'

interface CoinSettingsFormProps {
  initialData?: CoinRewardSettings
  onSubmit: (data: CoinRewardFormValues) => void
  isLoading?: boolean
}

export default function CoinSettingsForm({
  initialData,
  onSubmit,
  isLoading,
}: CoinSettingsFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<CoinRewardFormValues>({
    resolver: zodResolver(coinRewardSchema),
    defaultValues: initialData
      ? {
          coinsPerAmount: initialData.coinsPerAmount,
          rewardAmountThreshold: initialData.rewardAmountThreshold,
          coinValueInCash: initialData.coinValueInCash,
          minClaimCoin: initialData.minClaimCoin,
          maxClaimCoin: initialData.maxClaimCoin,
          isActive: initialData.isActive,
          referrerRewardCoins: initialData.referrerRewardCoins,
          refereeRewardCoins: initialData.refereeRewardCoins,
          isReferralActive: initialData.isReferralActive,
        }
      : {
          coinsPerAmount: 5,
          rewardAmountThreshold: 100,
          coinValueInCash: 0.1,
          minClaimCoin: 100,
          maxClaimCoin: 1000,
          isActive: true,
          referrerRewardCoins: 50,
          refereeRewardCoins: 50,
          isReferralActive: true,
        },
  })

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700"
    >
      <Card className="bg-white/80 backdrop-blur-xl border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] rounded-3xl overflow-hidden">
        <CardHeader className="bg-gray-50/50 border-b border-gray-100 p-8">
          <CardTitle className="text-xl font-bold flex items-center gap-3 text-gray-900 leading-none">
            <div className="p-3 bg-yellow-100 rounded-2xl text-yellow-600">
              <Coins size={24} />
            </div>
            Coin Reward Strategy
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8 space-y-8">
          {/* Earning Rules */}
          <div className="space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
              <IndianRupee size={16} />
              Earning Rules
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <Label className="text-gray-700 font-bold ml-1">Coins Earned</Label>
                <div className="relative">
                  <Input
                    type="number"
                    placeholder="e.g. 5"
                    className={`h-12 pl-10 rounded-xl bg-gray-50/50 border-gray-100 focus:bg-white transition-all font-medium ${
                      errors.coinsPerAmount ? 'border-red-500 ring-2 ring-red-500/10' : ''
                    }`}
                    {...register('coinsPerAmount', { valueAsNumber: true })}
                  />
                  <Coins className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                </div>
                {errors.coinsPerAmount && (
                  <span className="text-red-500 text-xs ml-1 font-medium">
                    {errors.coinsPerAmount.message}
                  </span>
                )}
                <p className="text-[10px] text-gray-400 ml-1 font-medium italic">
                  Amount of coins a user gets per threshold
                </p>
              </div>

              <div className="space-y-2">
                <Label className="text-gray-700 font-bold ml-1">Spending Threshold (₹)</Label>
                <div className="relative">
                  <Input
                    type="number"
                    placeholder="e.g. 100"
                    className={`h-12 pl-10 rounded-xl bg-gray-50/50 border-gray-100 focus:bg-white transition-all font-medium ${
                      errors.rewardAmountThreshold ? 'border-red-500 ring-2 ring-red-500/10' : ''
                    }`}
                    {...register('rewardAmountThreshold', { valueAsNumber: true })}
                  />
                  <IndianRupee className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                </div>
                {errors.rewardAmountThreshold && (
                  <span className="text-red-500 text-xs ml-1 font-medium">
                    {errors.rewardAmountThreshold.message}
                  </span>
                )}
                <p className="text-[10px] text-gray-400 ml-1 font-medium italic">
                  Purchase amount required to earn coins
                </p>
              </div>
            </div>
          </div>

          <hr className="border-gray-50" />

          {/* Redemption Rules */}
          <div className="space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
              <Info size={16} />
              Redemption Rules
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-2">
                <Label className="text-gray-700 font-bold ml-1">1 Coin Value (₹)</Label>
                <Input
                  type="number"
                  step="0.01"
                  placeholder="e.g. 0.1"
                  className={`h-12 rounded-xl bg-gray-50/50 border-gray-100 focus:bg-white transition-all font-medium ${
                    errors.coinValueInCash ? 'border-red-500 ring-2 ring-red-500/10' : ''
                  }`}
                  {...register('coinValueInCash', { valueAsNumber: true })}
                />
                {errors.coinValueInCash && (
                  <span className="text-red-500 text-xs ml-1 font-medium">
                    {errors.coinValueInCash.message}
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-gray-700 font-bold ml-1">Min. Claim (Coins)</Label>
                <Input
                  type="number"
                  placeholder="e.g. 100"
                  className={`h-12 rounded-xl bg-gray-50/50 border-gray-100 focus:bg-white transition-all font-medium ${
                    errors.minClaimCoin ? 'border-red-500 ring-2 ring-red-500/10' : ''
                  }`}
                  {...register('minClaimCoin', { valueAsNumber: true })}
                />
                {errors.minClaimCoin && (
                  <span className="text-red-500 text-xs ml-1 font-medium">
                    {errors.minClaimCoin.message}
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-gray-700 font-bold ml-1">Max. Claim (Coins)</Label>
                <Input
                  type="number"
                  placeholder="e.g. 1000"
                  className={`h-12 rounded-xl bg-gray-50/50 border-gray-100 focus:bg-white transition-all font-medium ${
                    errors.maxClaimCoin ? 'border-red-500 ring-2 ring-red-500/10' : ''
                  }`}
                  {...register('maxClaimCoin', { valueAsNumber: true })}
                />
                {errors.maxClaimCoin && (
                  <span className="text-red-500 text-xs ml-1 font-medium">
                    {errors.maxClaimCoin.message}
                  </span>
                )}
              </div>
            </div>
          </div>

          <hr className="border-gray-50" />

          {/* Referral Program */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                <Users size={16} />
                Referral Program
              </h3>
              <Controller
                name="isReferralActive"
                control={control}
                render={({ field }) => (
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-600">Enable</span>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      disabled={isLoading}
                      className="data-[state=checked]:bg-blue-500 scale-90"
                    />
                  </div>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <Label className="text-gray-700 font-bold ml-1">Referrer Reward (Coins)</Label>
                <div className="relative">
                  <Input
                    type="number"
                    placeholder="e.g. 50"
                    className={`h-12 pl-10 rounded-xl bg-gray-50/50 border-gray-100 focus:bg-white transition-all font-medium ${
                      errors.referrerRewardCoins ? 'border-red-500 ring-2 ring-red-500/10' : ''
                    }`}
                    {...register('referrerRewardCoins', { valueAsNumber: true })}
                  />
                  <Coins className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                </div>
                {errors.referrerRewardCoins && (
                  <span className="text-red-500 text-xs ml-1 font-medium">
                    {errors.referrerRewardCoins.message}
                  </span>
                )}
                <p className="text-[10px] text-gray-400 ml-1 font-medium italic">
                  Coins awarded to the person who invited the friend
                </p>
              </div>

              <div className="space-y-2">
                <Label className="text-gray-700 font-bold ml-1">Referee Reward (Coins)</Label>
                <div className="relative">
                  <Input
                    type="number"
                    placeholder="e.g. 50"
                    className={`h-12 pl-10 rounded-xl bg-gray-50/50 border-gray-100 focus:bg-white transition-all font-medium ${
                      errors.refereeRewardCoins ? 'border-red-500 ring-2 ring-red-500/10' : ''
                    }`}
                    {...register('refereeRewardCoins', { valueAsNumber: true })}
                  />
                  <Coins className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                </div>
                {errors.refereeRewardCoins && (
                  <span className="text-red-500 text-xs ml-1 font-medium">
                    {errors.refereeRewardCoins.message}
                  </span>
                )}
                <p className="text-[10px] text-gray-400 ml-1 font-medium italic">
                  Coins awarded to the friend who just joined
                </p>
              </div>
            </div>
          </div>

          <hr className="border-gray-50" />

          <div className="flex flex-row items-center justify-between rounded-2xl border border-gray-100 bg-gray-50/30 p-6">
            <div className="space-y-1">
              <Label className="text-gray-800 font-bold text-lg leading-none">System Status</Label>
              <p className="text-gray-500 text-sm font-medium">
                Enable or disable the entire coin reward earning and redemption logic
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
                  className="data-[state=checked]:bg-green-500 scale-110"
                />
              )}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-end gap-4">
        <Button
          type="submit"
          disabled={isLoading}
          className="h-14 px-12 rounded-2xl bg-gray-900 hover:bg-black text-white font-bold shadow-xl transition-all active:scale-[0.98] group"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Updating...
            </>
          ) : (
            <>
              <Save className="w-5 h-5 mr-2 group-hover:scale-110 transition-all" />
              Save Configuration
            </>
          )}
        </Button>
      </div>
    </form>
  )
}
