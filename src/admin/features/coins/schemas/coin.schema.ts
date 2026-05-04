import * as z from 'zod'

export const coinRewardSchema = z.object({
  coinsPerAmount: z.number().min(0, 'Coins per amount must be at least 0'),
  rewardAmountThreshold: z.number().min(1, 'Amount threshold must be at least 1'),
  coinValueInCash: z.number().min(0, 'Coin value must be at least 0'),
  minClaimCoin: z.number().min(0, 'Minimum claim coins must be at least 0'),
  maxClaimCoin: z.number().min(0, 'Maximum claim coins must be at least 0'),
  isActive: z.boolean(),
  referrerRewardCoins: z.number().min(0, 'Referrer reward must be at least 0'),
  refereeRewardCoins: z.number().min(0, 'Referee reward must be at least 0'),
  isReferralActive: z.boolean(),
})

export type CoinRewardFormValues = z.infer<typeof coinRewardSchema>
