import { useState, useEffect, useRef } from 'react'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Loader2, Save, Target } from 'lucide-react'
import { useSpinSettings, useUpdateSpinSettings } from '../../hooks/useRewards'
import { toast } from 'sonner'

export default function SpinLimitCard() {
  const { data, isLoading } = useSpinSettings()
  const updateMutation = useUpdateSpinSettings()
  const [limit, setLimit] = useState<string>('')

  const isInitialized = useRef(false)
  useEffect(() => {
    if (data?.data && !isInitialized.current) {
      setTimeout(() => {
        setLimit(data.data.dailyLimit.toString())
        isInitialized.current = true
      }, 0)
    }
  }, [data])

  const handleUpdate = async () => {
    const numLimit = parseInt(limit)
    if (isNaN(numLimit) || numLimit < 0) {
      toast.error('Please enter a valid number')
      return
    }

    try {
      await updateMutation.mutateAsync(numLimit)
      toast.success('Daily spin limit updated')
    } catch (error) {
      console.error(error)
      toast.error('Failed to update limit')
    }
  }

  if (isLoading) {
    return (
      <Card className="p-6 rounded-3xl border border-gray-100 bg-white/50 animate-pulse">
        <div className="h-20" />
      </Card>
    )
  }

  const currentSpins = data?.data.currentSpinsToday || 0
  const dailyLimit = data?.data.dailyLimit || 0
  const percentage = Math.min(100, (currentSpins / (dailyLimit || 1)) * 100)

  return (
    <Card className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm mb-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-gray-900 flex items-center justify-center text-white shadow-md">
            <Target size={20} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 leading-tight">Daily Spin Capacity</h3>
            <p className="text-gray-500 font-medium text-xs">Limit total lucky draws per day</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <div className="flex flex-col">
            <div className="flex justify-between items-end mb-1.5 px-1">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">
                Usage
              </span>
              <span className="text-sm font-bold text-gray-900 leading-none">
                {currentSpins} / {dailyLimit}
              </span>
            </div>
            <div className="w-full sm:w-40 bg-gray-100 h-2 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-1000 ${
                  percentage > 90 ? 'bg-red-500' : percentage > 70 ? 'bg-yellow-500' : 'bg-gray-900'
                }`}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 border-l border-gray-100 pl-4 ml-0 sm:ml-2">
            <div className="relative w-24">
              <Input
                type="number"
                value={limit}
                onChange={(e) => setLimit(e.target.value)}
                className="h-11 rounded-xl border-transparent bg-gray-50 focus:bg-white focus:border-gray-200 font-bold text-gray-900"
              />
            </div>
            <Button
              onClick={handleUpdate}
              disabled={updateMutation.isPending || limit === data?.data.dailyLimit.toString()}
              className="h-11 px-4 rounded-xl bg-gray-900 hover:bg-black text-white font-bold shadow-md disabled:bg-gray-200"
            >
              {updateMutation.isPending ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Save size={18} />
              )}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}
