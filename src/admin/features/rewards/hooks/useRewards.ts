import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import {
  getRewards,
  getRewardById,
  createReward,
  updateReward,
  deleteReward,
  toggleRewardStatus,
  getSpinHistory,
  getSpinSettings,
  updateSpinSettings,
} from '../api/reward.api'

import type { CreateRewardData } from '../api/reward.api'

interface ApiError {
  response?: {
    data?: {
      message?: string
    }
  }
}

const REWARD_KEY = 'rewards'

// GET ALL
export function useRewards(search?: string, isActive?: string | boolean) {
  return useQuery({
    queryKey: [REWARD_KEY, search, isActive],
    queryFn: () => getRewards(search, isActive),
  })
}

// GET BY ID
export function useRewardDetail(id: string | undefined) {
  return useQuery({
    queryKey: [REWARD_KEY, id],
    queryFn: () => getRewardById(id!),
    enabled: !!id,
  })
}

// ACTIONS
export function useRewardActions() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  // CREATE
  const createMutation = useMutation({
    mutationFn: (data: CreateRewardData) => createReward(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [REWARD_KEY] })
      toast.success('Reward created successfully')
      navigate('/admin/rewards')
    },
    onError: (error: unknown) => {
      const message = (error as ApiError)?.response?.data?.message || 'Failed to create reward'
      toast.error(message)
    },
  })

  // UPDATE
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CreateRewardData> }) =>
      updateReward(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [REWARD_KEY] })
      queryClient.invalidateQueries({ queryKey: [REWARD_KEY, 'detail'] })
      toast.success('Reward updated successfully')
      navigate('/admin/rewards')
    },
    onError: (error: unknown) => {
      const message = (error as ApiError)?.response?.data?.message || 'Failed to update reward'
      toast.error(message)
    },
  })

  // TOGGLE STATUS
  const toggleStatusMutation = useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      toggleRewardStatus(id, isActive),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [REWARD_KEY] })
      toast.success('Status updated successfully')
    },
    onError: (error: unknown) => {
      const message = (error as ApiError)?.response?.data?.message || 'Failed to update status'
      toast.error(message)
    },
  })

  // DELETE
  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteReward(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [REWARD_KEY] })
      toast.success('Reward deleted successfully')
    },
    onError: (error: unknown) => {
      const message = (error as ApiError)?.response?.data?.message || 'Failed to delete reward'
      toast.error(message)
    },
  })

  return {
    createReward: createMutation,
    updateReward: updateMutation,
    toggleStatus: toggleStatusMutation,
    deleteReward: deleteMutation,
    isPending: createMutation.isPending || updateMutation.isPending || deleteMutation.isPending,
  }
}

export function useSpinHistory(search?: string, status?: string) {
  return useQuery({
    queryKey: [REWARD_KEY, 'history', search, status],
    queryFn: () => getSpinHistory(search, status),
  })
}

export function useSpinSettings() {
  return useQuery({
    queryKey: [REWARD_KEY, 'settings'],
    queryFn: () => getSpinSettings(),
  })
}

export function useUpdateSpinSettings() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (limit: number) => updateSpinSettings(limit),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [REWARD_KEY, 'settings'] })
    },
  })
}
