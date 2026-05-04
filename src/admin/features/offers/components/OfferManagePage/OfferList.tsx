import { useState } from 'react'
import { MoreHorizontal, Edit2, Trash2, Layers } from 'lucide-react'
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
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { useOfferActions } from '../../hooks/useOffer'
import { type Offer } from '../../api/offer.api'
import OfferListSkeleton from './OfferListSkeleton'
import DeleteConfirmationModal from '@/admin/components/shared/DeleteConfirmationModal'

interface OfferListProps {
  onEdit: (id: string) => void
  offers: Offer[]
  totalCount: number
  page?: number
  limit?: number
  isLoading: boolean
}

export default function OfferList({
  onEdit,
  offers,
  totalCount,
  page = 1,
  limit = offers.length,
  isLoading,
}: OfferListProps) {
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const { toggleStatus, deleteOffer } = useOfferActions()

  const handleToggle = (id: string, currentStatus: boolean) => {
    toggleStatus.mutate({ id, isActive: !currentStatus })
  }

  const handleDelete = () => {
    if (deleteId) {
      deleteOffer.mutate(deleteId, {
        onSuccess: () => setDeleteId(null),
      })
    }
  }

  if (isLoading) {
    return <OfferListSkeleton />
  }

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow className="border-gray-100 hover:bg-transparent">
              <TableHead className="w-16 font-bold text-gray-700 h-14 pl-6">SL</TableHead>
              <TableHead className="font-bold text-gray-700 h-14">Offer Title</TableHead>
              <TableHead className="font-bold text-gray-700 h-14">Discount</TableHead>
              <TableHead className="font-bold text-gray-700 h-14">Duration</TableHead>
              <TableHead className="font-bold text-gray-700 h-14 text-center">Status</TableHead>
              <TableHead className="text-right font-bold text-gray-700 h-14 px-6">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {offers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-48 text-center text-gray-500 font-medium">
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <Layers className="w-12 h-12 text-gray-200" />
                    <p>No offers found.</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              offers.map((offer, index) => {
                const isDiscountPct = offer.discountType === 'PERCENTAGE'
                const discountText = isDiscountPct
                  ? `${offer.discountValue}% OFF`
                  : `$${offer.discountValue} OFF`

                const startDate = new Date(offer.startDate).toLocaleDateString()
                const endDate = new Date(offer.endDate).toLocaleDateString()

                return (
                  <TableRow
                    key={offer.id}
                    className="border-gray-50 hover:bg-blue-50/30 transition-colors group"
                  >
                    <TableCell className="py-4 pl-6 font-medium text-gray-500 text-xs">
                      {String(totalCount - ((page - 1) * limit + index)).padStart(2, '0')}
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="font-bold text-gray-900">{offer.title}</div>
                      <div className="text-xs text-gray-500 font-medium mt-0.5 max-w-xs truncate">
                        {offer.description}
                      </div>
                    </TableCell>
                    <TableCell className="py-4">
                      <Badge
                        variant="secondary"
                        className={`font-bold px-3 py-1 rounded-lg ${isDiscountPct ? 'bg-purple-50 text-purple-700' : 'bg-emerald-50 text-emerald-700'}`}
                      >
                        {discountText}
                      </Badge>
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="text-sm font-medium text-gray-700">{startDate}</div>
                      <div className="text-xs text-gray-400 mt-0.5">to {endDate}</div>
                    </TableCell>
                    <TableCell className="py-4 text-center">
                      <div className="flex justify-center">
                        <Switch
                          checked={offer.isActive}
                          onCheckedChange={() => handleToggle(offer.id, offer.isActive)}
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
                            onClick={() => onEdit(offer.id)}
                            className="rounded-xl px-3 py-2.5 font-bold text-gray-700 focus:bg-blue-50 focus:text-blue-600 cursor-pointer"
                          >
                            <Edit2 className="mr-2 h-4 w-4" />
                            Edit Offer
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => setDeleteId(offer.id)}
                            className="rounded-xl px-3 py-2.5 font-bold text-red-600 focus:bg-red-50 focus:text-red-700 cursor-pointer"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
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
        loading={deleteOffer.isPending}
        title="Delete Offer?"
        description="Are you sure you want to delete this offer? This promotional campaign will be removed from all associated products."
      />
    </div>
  )
}
