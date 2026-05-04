import { useParams, useNavigate } from 'react-router-dom'
import { useRewardDetail, useRewardActions } from '../hooks/useRewards'
import RewardForm from '../components/RewardForm/RewardForm'
import { Button } from '@/components/ui/button'
import { ChevronLeft, Loader2 } from 'lucide-react'

import type { RewardFormValues } from '../schemas/reward.schema'

export default function EditRewardPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data, isLoading } = useRewardDetail(id)
  const { updateReward, isPending } = useRewardActions()

  const handleSubmit = (formData: RewardFormValues) => {
    if (id) {
      updateReward.mutate({ id, data: formData })
    }
  }

  if (isLoading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-gray-900" />
      </div>
    )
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
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Edit Reward</h1>
          <p className="text-gray-500 font-medium mt-1">Update reward details and configuration</p>
        </div>
      </div>

      {data?.data && (
        <RewardForm initialData={data.data} onSubmit={handleSubmit} isLoading={isPending} />
      )}
    </div>
  )
}
