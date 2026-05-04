import { useRewardActions } from '../hooks/useRewards'
import RewardForm from '../components/RewardForm/RewardForm'
import { Button } from '@/components/ui/button'
import { ChevronLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import type { RewardFormValues } from '../schemas/reward.schema'

export default function AddRewardPage() {
  const navigate = useNavigate()
  const { createReward, isPending } = useRewardActions()

  const handleSubmit = (data: RewardFormValues) => {
    createReward.mutate(data)
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-24">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/admin/rewards')}
              className="h-8 w-8 p-0 rounded-lg hover:bg-white hover:shadow-sm"
            >
              <ChevronLeft size={18} />
            </Button>
            <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">
              Rewards Pool
            </span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Add New Reward</h1>
          <p className="text-gray-500 font-medium mt-1">
            Configure a new reward and its winning probability
          </p>
        </div>
      </div>

      <RewardForm onSubmit={handleSubmit} isLoading={isPending} />
    </div>
  )
}
