import { Coins } from 'lucide-react'
import CoinSettingsForm from '../components/CoinSettingsForm'
import { useCoinRewardSettings, useUpdateCoinRewardSettings } from '../hooks/useCoins'

export default function CoinSettingsPage() {
  const { data: coinSettings, isLoading: isCoinLoading } = useCoinRewardSettings()
  const updateCoinMutation = useUpdateCoinRewardSettings()

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-1">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 leading-none flex items-center gap-3">
            <Coins className="w-8 h-8 text-yellow-500" />
            Coin Reward Settings
          </h1>
          <p className="text-gray-500 font-medium ml-1">
            Manage your platform's virtual currency earning and redemption rules
          </p>
        </div>
      </div>

      <div className="max-w-5xl">
        <CoinSettingsForm
          initialData={coinSettings?.data}
          isLoading={isCoinLoading || updateCoinMutation.isPending}
          onSubmit={(val) => updateCoinMutation.mutate(val)}
        />
      </div>
    </div>
  )
}
