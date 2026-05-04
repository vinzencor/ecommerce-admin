import { useState } from 'react'
import { MoreHorizontal, Edit2, Trash2, Gift } from 'lucide-react'
import { toggleRewardStatus, deleteReward } from '../../api/reward.api'
import { toast } from 'sonner'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import DeleteConfirmationModal from '@/admin/components/shared/DeleteConfirmationModal'
import TableSkeleton from '@/admin/components/shared/TableSkeleton'
import type { Reward } from '../../api/reward.api'

interface RewardListProps {
  onEdit: (id: string) => void
  rewards: Reward[]
  isLoading: boolean
  page: number
  limit: number
  totalCount: number
}

export default function RewardList({
  onEdit,
  rewards,
  isLoading,
  page,
  limit,
  totalCount,
}: RewardListProps) {
  // Removed initialRewards state logic as pagination should be handled by the parent
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [togglingId, setTogglingId] = useState<string | null>(null)

  const handleToggle = async (id: string, isActive: boolean) => {
    setTogglingId(id)
    try {
      await toggleRewardStatus(id, !isActive)
      // The parent should refetch or update state
      toast.success(`Reward ${!isActive ? 'activated' : 'deactivated'} successfully`)
    } catch (error) {
      console.error(error)
      toast.error('Unable to update reward status')
    } finally {
      setTogglingId(null)
    }
  }

  const handleDelete = async () => {
    if (!deleteId) return
    setDeleting(true)
    try {
      await deleteReward(deleteId)
      // Assume parent manages data
      setDeleteId(null)
      toast.success('Reward deleted successfully')
    } catch (error) {
      console.error('Delete failed', error)
      toast.error('Unable to delete reward')
    } finally {
      setDeleting(false)
    }
  }

  if (isLoading) {
    return (
      <TableSkeleton
        columns={[
          { label: 'SL', type: 'number', headClassName: 'w-16 pl-6' },
          { label: 'Reward Name', type: 'text' },
          { label: 'Type', type: 'badge' },
          { label: 'Value', type: 'text' },
          { label: 'Probability', type: 'text' },
          { label: 'Active', type: 'toggle', headClassName: 'text-center' },
          { label: 'Actions', type: 'action', headClassName: 'text-right px-6' },
        ]}
        rows={5}
      />
    )
  }

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow className="border-gray-100 hover:bg-transparent">
              <TableHead className="w-16 font-bold text-gray-600 pl-6 h-12">SL</TableHead>
              <TableHead className="font-bold text-gray-600 h-12">Reward Name</TableHead>
              <TableHead className="font-bold text-gray-600 h-12">Type</TableHead>
              <TableHead className="font-bold text-gray-600 h-12">Value</TableHead>
              <TableHead className="font-bold text-gray-600 h-12">Probability</TableHead>
              <TableHead className="font-bold text-gray-600 h-12 text-center">Active</TableHead>
              <TableHead className="text-right font-bold text-gray-600 h-12 px-6">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rewards.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-48 text-center text-gray-500 font-medium">
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <Gift className="w-12 h-12 text-gray-200" />
                    <p>No rewards found.</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              rewards.map((reward, index) => (
                <TableRow
                  key={reward.id}
                  className="border-gray-50 hover:bg-gray-50/50 transition-colors group"
                >
                  <TableCell className="py-4 pl-6 font-medium text-gray-500">
                    {String(totalCount - ((page - 1) * limit + index)).padStart(2, '0')}
                  </TableCell>
                  <TableCell className="py-4 font-bold text-gray-900">{reward.name}</TableCell>
                  <TableCell className="py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        reward.type === 'Coupon'
                          ? 'bg-blue-50 text-blue-600'
                          : reward.type === 'Wallet'
                            ? 'bg-green-50 text-green-600'
                            : reward.type === 'Product'
                              ? 'bg-purple-50 text-purple-600'
                              : 'bg-gray-50 text-gray-600'
                      }`}
                    >
                      {reward.type}
                    </span>
                  </TableCell>
                  <TableCell className="py-4 font-medium text-gray-700">
                    {reward.type === 'Wallet' ? `₹${reward.value}` : reward.value}
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-gray-100 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-gray-900 h-full rounded-full"
                          style={{ width: `${reward.probability}%` }}
                        />
                      </div>
                      <span className="text-sm font-bold text-gray-900">{reward.probability}%</span>
                    </div>
                  </TableCell>
                  <TableCell className="py-4 text-center">
                    <div className="flex justify-center">
                      <Switch
                        checked={reward.isActive}
                        onCheckedChange={() => handleToggle(reward.id, reward.isActive)}
                        disabled={togglingId === reward.id}
                        className="data-[state=checked]:bg-green-500"
                      />
                    </div>
                  </TableCell>
                  <TableCell className="py-4 text-right px-6">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          className="h-10 w-10 p-0 rounded-xl hover:bg-white hover:shadow-md transition-all"
                        >
                          <MoreHorizontal className="h-5 w-5 text-gray-500" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="rounded-2xl border-0 shadow-xl bg-white/95 backdrop-blur-xl p-2 min-w-40"
                      >
                        <DropdownMenuLabel className="text-gray-400 text-xs font-bold uppercase tracking-widest px-3 py-2">
                          Actions
                        </DropdownMenuLabel>
                        <DropdownMenuItem
                          onClick={() => onEdit(reward.id)}
                          className="rounded-xl px-3 py-2.5 font-bold text-gray-700 focus:bg-blue-50 focus:text-blue-600 cursor-pointer"
                        >
                          <Edit2 className="mr-2 h-4 w-4" />
                          Edit Reward
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => setDeleteId(reward.id)}
                          className="rounded-xl px-3 py-2.5 font-bold text-red-600 focus:bg-red-50 focus:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      <DeleteConfirmationModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete Reward?"
        description="Are you sure you want to delete this reward? This action cannot be undone."
      />
    </div>
  )
}
