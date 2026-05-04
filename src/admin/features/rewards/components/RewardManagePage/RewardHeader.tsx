import { Button } from '@/components/ui/button'
import { Plus, History, ArrowLeft } from 'lucide-react'

interface RewardHeaderProps {
  onAdd: () => void
  onViewChange: (view: 'rewards' | 'history') => void
  currentView: 'rewards' | 'history'
}

export default function RewardHeader({ onAdd, onViewChange, currentView }: RewardHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-1 mb-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 leading-none">
          Reward Management
        </h1>
        <p className="text-gray-500 font-medium">
          {currentView === 'history'
            ? 'Track and manage reward distributions'
            : 'Configure and manage reward pool / Spin the wheel'}
        </p>
      </div>

      <div className="flex items-center gap-3">
        {currentView === 'history' ? (
          <Button
            onClick={() => onViewChange('rewards')}
            variant="outline"
            className="h-12 px-6 rounded-xl border-gray-200 hover:bg-gray-50 transition-all font-semibold group shadow-sm text-gray-600"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 duration-300 transition-all" />
            Back to Rewards
          </Button>
        ) : (
          <Button
            onClick={() => onViewChange('history')}
            className="h-12 px-6 rounded-xl bg-gray-900 hover:bg-black text-white font-semibold shadow-sm transition-all active:scale-[0.98] group"
          >
            <History className="w-4 h-4 mr-2 group-hover:rotate-[360deg] duration-700 transition-all" />
            Spin History
          </Button>
        )}

        <Button
          onClick={onAdd}
          className="h-12 px-6 rounded-xl bg-gray-900 hover:bg-black text-white font-semibold shadow-sm transition-all active:scale-[0.98] group"
        >
          <Plus className="w-4 h-4 mr-2 group-hover:rotate-90 transition-all duration-300" />
          Add Reward
        </Button>
      </div>
    </div>
  )
}
