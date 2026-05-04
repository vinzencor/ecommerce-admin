import api from '@/lib/axios'

export type RewardType = 'Coupon' | 'Wallet' | 'Product' | 'None'

export interface Reward {
  id: string
  name: string
  type: RewardType
  value: string
  probability: number
  isActive: boolean
}

export interface SpinRecord {
  id: string
  userName: string
  rewardWon: string
  date: string
  expiry: string
  status: 'Claimed' | 'Pending' | 'Expired' | string
}

export interface SpinSettings {
  dailyLimit: number
  currentSpinsToday: number
}

export interface CreateRewardData {
  name: string
  type: RewardType
  value: string
  probability: number
  isActive: boolean
}

type RewardQueryFlag = string | boolean | undefined

const normalizeIsActive = (isActive?: RewardQueryFlag): boolean | undefined => {
  if (isActive === undefined || isActive === '' || isActive === 'all') {
    return undefined
  }

  if (typeof isActive === 'boolean') {
    return isActive
  }

  if (isActive === 'true') {
    return true
  }

  if (isActive === 'false') {
    return false
  }

  return undefined
}

export const getRewards = async (search?: string, isActive?: RewardQueryFlag) => {
  const response = await api.get('/admin/rewards/all', {
    params: {
      ...(search ? { search } : {}),
      ...(normalizeIsActive(isActive) !== undefined ? { isActive: normalizeIsActive(isActive) } : {}),
    },
  })
  return response.data
}

export const getAllRewards = getRewards

export const getRewardById = async (id: string) => {
  const response = await api.get(`/admin/rewards/${id}`)
  return response.data
}

export const createReward = async (data: CreateRewardData) => {
  const response = await api.post('/admin/rewards', data)
  return response.data
}

export const updateReward = async (id: string, data: Partial<CreateRewardData>) => {
  const response = await api.patch(`/admin/rewards/${id}`, data)
  return response.data
}

export const deleteReward = async (id: string) => {
  const response = await api.delete(`/admin/rewards/${id}`)
  return response.data
}

export const toggleRewardStatus = async (id: string, isActive: boolean) => {
  const response = await api.patch(`/admin/rewards/toggle-status/${id}`, { isActive })
  return response.data
}

export const getSpinHistory = async (search?: string, status?: string) => {
  const response = await api.get('/admin/rewards/spin-history', {
    params: {
      ...(search ? { search } : {}),
      ...(status && status !== 'all' ? { status } : {}),
    },
  })
  return response.data
}

export const getSpinSettings = async () => {
  const response = await api.get('/admin/rewards/spin-settings')
  return response.data
}

export const updateSpinSettings = async (limit: number) => {
  const response = await api.patch('/admin/rewards/spin-settings', { dailyLimit: limit })
  return response.data
}

export const grantReward = async (data: {
  userId: string
  amount: number
  type: string
  description?: string
}) => {
  const response = await api.post('/admin/rewards/give', data)
  return response.data
}
