const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export interface CoinRewardSettings {
  id?: string
  coinsPerAmount: number
  rewardAmountThreshold: number
  coinValueInCash: number
  minClaimCoin: number
  maxClaimCoin: number
  isActive: boolean
  referrerRewardCoins: number
  refereeRewardCoins: number
  isReferralActive: boolean
  createdAt?: string
  updatedAt?: string
}

export interface CoinRewardSettingsResponse {
  success: boolean
  message: string
  data: CoinRewardSettings
}

// DUMMY DATA STATE
let DUMMY_COIN_SETTINGS: CoinRewardSettings = {
  id: '1',
  coinsPerAmount: 5,
  rewardAmountThreshold: 100,
  coinValueInCash: 0.1,
  minClaimCoin: 100,
  maxClaimCoin: 1000,
  isActive: true,
  referrerRewardCoins: 50,
  refereeRewardCoins: 50,
  isReferralActive: true,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}

export const getCoinRewardSettings = async (): Promise<CoinRewardSettingsResponse> => {
  await delay(300)
  return {
    success: true,
    message: 'Coin settings fetched successfully',
    data: DUMMY_COIN_SETTINGS,
  }
}

export const updateCoinRewardSettings = async (
  data: Partial<CoinRewardSettings>
): Promise<CoinRewardSettingsResponse> => {
  await delay(500)
  DUMMY_COIN_SETTINGS = {
    ...DUMMY_COIN_SETTINGS,
    ...data,
    updatedAt: new Date().toISOString(),
  }
  return {
    success: true,
    message: 'Coin settings updated successfully',
    data: DUMMY_COIN_SETTINGS,
  }
}
