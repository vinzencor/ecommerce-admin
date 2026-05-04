import { useState } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Tag, Percent, Banknote, Edit2, Trash2, Layers, MoreHorizontal } from 'lucide-react'
import { format } from 'date-fns'
import { type Coupon } from '../../api/coupon.api'
import { useNavigate } from 'react-router-dom'
import DeleteConfirmationModal from '@/admin/components/shared/DeleteConfirmationModal'

interface CouponListProps {
  coupons: Coupon[]
  onToggleStatus: (id: string, isActive: boolean) => void
  onDelete: (id: string) => void
  isDeleting?: boolean
  isToggling?: boolean
  togglingId?: string | null
  totalCount: number
  page?: number
  limit?: number
}

export default function CouponList({
  coupons,
  onToggleStatus,
  onDelete,
  isDeleting = false,
  isToggling = false,
  togglingId = null,
  totalCount,
  page = 1,
  limit = coupons.length,
}: CouponListProps) {
  const navigate = useNavigate()
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [couponToDelete, setCouponToDelete] = useState<string | null>(null)

  const handleDeleteClick = (id: string) => {
    setCouponToDelete(id)
    setDeleteModalOpen(true)
  }

  const handleConfirmDelete = () => {
    if (couponToDelete) {
      onDelete(couponToDelete)
      setDeleteModalOpen(false)
      setCouponToDelete(null)
    }
  }

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow className="border-gray-100 hover:bg-transparent">
              <TableHead className="w-16 font-bold text-gray-600 h-14 pl-6">SL</TableHead>
              <TableHead className="font-bold text-gray-600 h-14">Coupon Info</TableHead>
              <TableHead className="font-bold text-gray-600 h-14">Discount</TableHead>
              <TableHead className="font-bold text-gray-600 h-14">Usage</TableHead>
              <TableHead className="font-bold text-gray-600 h-14">Validity</TableHead>
              <TableHead className="font-bold text-gray-600 h-14 text-center">Status</TableHead>
              <TableHead className="w-16 text-right font-bold text-gray-600 h-14 pr-6">
                Action
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {coupons.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-48 text-center text-gray-500 font-medium">
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <Layers className="w-12 h-12 text-gray-200" />
                    <p>No coupons found.</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              coupons.map((coupon: Coupon, index: number) => (
                <TableRow
                  key={coupon.id}
                  className="border-gray-50 hover:bg-gray-50/50 transition-colors group"
                >
                  <TableCell className="py-5 pl-6 font-medium text-gray-400 text-xs">
                    {String(totalCount - ((page - 1) * limit + index)).padStart(2, '0')}
                  </TableCell>
                  <TableCell className="py-5">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-gray-100 rounded-xl text-gray-600 transition-colors group-hover:bg-gray-200">
                        <Tag size={18} />
                      </div>
                      <div>
                        <div className="font-black text-gray-900 tracking-tight flex items-center gap-2 uppercase">
                          {coupon.code}
                        </div>
                        <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">
                          ID: {coupon.id.slice(0, 8)}...
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="py-5">
                    <div className="flex items-center gap-2">
                      <Badge
                        className={
                          coupon.discountType === 'PERCENTAGE'
                            ? 'bg-blue-50 text-blue-700 border-0 font-bold'
                            : 'bg-orange-50 text-orange-700 border-0 font-bold'
                        }
                      >
                        {coupon.discountType === 'PERCENTAGE' ? (
                          <Percent size={12} className="mr-1" />
                        ) : (
                          <Banknote size={12} className="mr-1" />
                        )}
                        {coupon.discountValue}
                        {coupon.discountType === 'PERCENTAGE' ? '%' : ' OFF'}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="py-5 text-sm">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-900">{coupon.usedCount}</span>
                        <span className="text-xs text-gray-400 font-medium">Used</span>
                      </div>
                      <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                        Limit: {coupon.usageLimit || '∞'}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="py-5">
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-gray-700">
                        {format(new Date(coupon.startDate), 'dd MMM yyyy')}
                      </div>
                      <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                        to {format(new Date(coupon.endDate), 'dd MMM yyyy')}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="py-5">
                    <div className="flex items-center justify-center gap-2">
                      <Switch
                        checked={coupon.isActive}
                        disabled={isToggling && togglingId === coupon.id}
                        onCheckedChange={(checked: boolean) => onToggleStatus(coupon.id, checked)}
                        className="data-[state=checked]:bg-gray-900"
                      />
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider w-12 ${coupon.isActive ? 'text-green-600' : 'text-gray-400'}`}
                      >
                        {coupon.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="py-5 text-right pr-6">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          className="h-8 w-8 p-0 hover:bg-white hover:shadow-sm rounded-full"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="w-48 rounded-xl p-2 shadow-xl border-gray-100"
                      >
                        <DropdownMenuLabel className="text-[10px] text-gray-400 font-bold uppercase py-2 px-3">
                          Actions
                        </DropdownMenuLabel>
                        <DropdownMenuItem
                          onClick={() => navigate(`/admin/coupons/edit/${coupon.id}`)}
                          className="rounded-lg font-bold cursor-pointer flex items-center gap-2 py-2.5"
                        >
                          <Edit2 size={14} className="text-blue-500" />
                          <span>Edit Coupon</span>
                        </DropdownMenuItem>
                        <div className="h-px bg-gray-100 my-1 mx-1" />
                        <DropdownMenuItem
                          onClick={() => handleDeleteClick(coupon.id)}
                          className="rounded-lg font-bold cursor-pointer flex items-center gap-2 py-2.5 text-red-600 focus:text-red-700 focus:bg-red-50"
                        >
                          <Trash2 size={14} />
                          <span>Delete Permanent</span>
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
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        loading={isDeleting}
        title="Delete Coupon?"
        description="This will permanently delete this discount code. Customers will no longer be able to use it."
      />
    </>
  )
}
