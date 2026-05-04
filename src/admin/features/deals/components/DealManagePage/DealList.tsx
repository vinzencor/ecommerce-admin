import { useState } from 'react'
import { MoreHorizontal, Edit2, Trash2, Flame, Layers } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useDealActions } from '../../hooks/useDeals'
import { type Deal } from '../../api/deal.api'
import { format } from 'date-fns'
import DeleteConfirmationModal from '@/admin/components/shared/DeleteConfirmationModal'
import DealListSkeleton from './DealListSkeleton'

interface DealListProps {
  onEdit: (id: string) => void
  deals: Deal[]
  isLoading: boolean
  page: number
  limit: number
  totalCount: number
}

export default function DealList({
  onEdit,
  deals,
  isLoading,
  page,
  limit,
  totalCount,
}: DealListProps) {
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const { toggleStatus, deleteDeal } = useDealActions()

  const handleToggle = (id: string, currentStatus: boolean) => {
    toggleStatus.mutate({ id, isActive: !currentStatus })
  }

  const handleDelete = () => {
    if (deleteId) {
      deleteDeal.mutate(deleteId, {
        onSuccess: () => setDeleteId(null),
      })
    }
  }

  if (isLoading) {
    return <DealListSkeleton />
  }

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow className="border-gray-100 hover:bg-transparent">
              <TableHead className="w-16 font-bold text-gray-700 h-14 pl-6">SL</TableHead>
              <TableHead className="font-bold text-gray-700 h-14">Product Details</TableHead>
              <TableHead className="font-bold text-gray-700 h-14 text-center">Discount</TableHead>
              <TableHead className="font-bold text-gray-700 h-14 text-center">Schedule</TableHead>
              <TableHead className="font-bold text-gray-700 h-14 text-center">Status</TableHead>
              <TableHead className="text-right font-bold text-gray-700 h-14 px-6">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {deals.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-48 text-center text-gray-500 font-medium">
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <Layers className="w-12 h-12 text-gray-200" />
                    <p>No deals found.</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              deals.map((deal, index) => {
                const isDiscountPct = deal.discountType === 'PERCENTAGE'
                const discountText = isDiscountPct
                  ? `${deal.discountValue}% OFF`
                  : `₹${deal.discountValue} OFF`

                const dealDateObj = new Date(deal.date)
                const today = new Date()
                today.setHours(0, 0, 0, 0)
                
                const isPast = dealDateObj < today
                const isToday = dealDateObj.getTime() === today.getTime()
                
                const parseTime = (timeStr: string) => {
                  if (!timeStr) return null
                  if (timeStr.includes('T')) {
                    const timePart = timeStr.split('T')[1].substring(0, 5)
                    const [h, m] = timePart.split(':').map(Number)
                    return { h, m }
                  }
                  const [h, m] = timeStr.split(':').map(Number)
                  return { h, m }
                }

                const now = new Date()
                const currentH = now.getHours()
                const currentM = now.getMinutes()
                
                const start = parseTime(deal.startTime)
                const end = parseTime(deal.endTime)
                
                let isLive = false
                if (isToday) {
                  if (!start && !end) {
                    isLive = true
                  } else if (start && end) {
                    const startVal = start.h * 60 + start.m
                    const endVal = end.h * 60 + end.m
                    const currentVal = currentH * 60 + currentM
                    isLive = currentVal >= startVal && currentVal <= endVal
                  }
                }

                const formatTime = (timeStr: string) => {
                  if (!timeStr) return 'N/A'
                  try {
                    const t = parseTime(timeStr)
                    if (!t) return timeStr
                    const dummyDate = new Date()
                    dummyDate.setHours(t.h, t.m, 0)
                    return format(dummyDate, 'hh:mm a')
                  } catch {
                    return timeStr
                  }
                }

                const startTimeDisp = formatTime(deal.startTime)
                const endTimeDisp = formatTime(deal.endTime)

                return (
                  <TableRow
                    key={deal.id}
                    className="border-gray-50 hover:bg-blue-50/30 transition-colors group"
                  >
                    <TableCell className="py-4 pl-6 font-medium text-gray-500 text-xs">
                      {String(totalCount - ((page - 1) * limit + index)).padStart(2, '0')}
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gray-50 overflow-hidden border border-gray-100 p-1 flex-shrink-0">
                          {deal.product?.variants?.[0]?.images?.[0] ? (
                            <img
                              src={deal.product.variants[0].images[0].imageUrl}
                              alt={deal.product.productName}
                              className="w-full h-full object-cover rounded-lg"
                            />
                          ) : (
                            <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-300">
                              <Flame size={16} />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-gray-900 truncate max-w-[200px]">
                            {deal.product?.productName || 'Unknown Product'}
                          </div>
                          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5 text-xs">
                            ID: {deal.id.split('-')[0]}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="py-4 text-center">
                      <Badge
                        variant="secondary"
                        className={`font-bold px-3 py-1 rounded-lg ${isDiscountPct ? 'bg-purple-50 text-purple-700' : 'bg-emerald-50 text-emerald-700'}`}
                      >
                        {discountText}
                      </Badge>
                    </TableCell>
                    <TableCell className="py-4 text-center">
                      <div className="text-sm font-bold text-gray-700">{format(dealDateObj, 'MMM dd, yyyy')}</div>
                      <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-0.5">
                        {startTimeDisp} - {endTimeDisp}
                      </div>
                      <div
                        className={`text-[10px] font-black uppercase tracking-widest mt-1 ${
                          isLive ? 'text-green-600' : isPast ? 'text-gray-400' : 'text-orange-500'
                        }`}
                      >
                        {isLive ? 'Live Now' : isPast ? 'Expired' : 'Upcoming'}
                      </div>
                    </TableCell>
                    <TableCell className="py-4 text-center">
                      <div className="flex justify-center">
                        <Switch
                          checked={deal.isActive}
                          onCheckedChange={() => handleToggle(deal.id, deal.isActive)}
                          disabled={toggleStatus.isPending}
                          className="data-[state=checked]:bg-green-500"
                        />
                      </div>
                    </TableCell>
                    <TableCell className="py-4 text-right px-6">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            className="h-8 w-8 p-0 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-900 transition-all"
                          >
                            <MoreHorizontal className="w-5 h-5" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          align="end"
                          className="w-40 p-1.5 rounded-2xl border-gray-100 shadow-2xl bg-white/95 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-200"
                        >
                          <DropdownMenuItem
                            onClick={() => onEdit(deal.id)}
                            className="flex items-center gap-2 px-3 py-2.5 rounded-xl cursor-pointer text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all font-bold text-xs"
                          >
                            <Edit2 size={14} />
                            <span>Edit Deal</span>
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => setDeleteId(deal.id)}
                            className="flex items-center gap-2 px-3 py-2.5 rounded-xl cursor-pointer text-red-600 hover:bg-red-50 transition-all font-bold text-xs"
                          >
                            <Trash2 size={14} />
                            <span>Delete Deal</span>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </div>

      <DeleteConfirmationModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        loading={deleteDeal.isPending}
        title="Delete Deal?"
        description="Are you sure you want to delete this deal? This promotion will be removed from the daily schedule."
      />
    </div>
  )
}
