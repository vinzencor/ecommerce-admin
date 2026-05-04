import { useNavigate } from 'react-router-dom'
import { format } from 'date-fns'
import { MoreHorizontal, Mail, Eye, Package, Star } from 'lucide-react'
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
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import TableSkeleton from '@/admin/components/shared/TableSkeleton'
import type { Vendor } from '../../api/vendors.api'
import { useToggleVendorFavorite } from '../../hooks/useVendors'

interface VendorListProps {
  vendors: Vendor[]
  isLoading?: boolean
  isToggling?: boolean
  togglingId?: string | null
  onToggleAccountStatus: (id: string, isActive: boolean) => void
}

export default function VendorList({
  vendors,
  isLoading,
  isToggling,
  togglingId,
  onToggleAccountStatus,
}: VendorListProps) {
  const navigate = useNavigate()
  const { mutate: toggleFavorite } = useToggleVendorFavorite()

  if (isLoading) {
    return (
      <TableSkeleton
        columns={[
          { label: 'SL', type: 'number', headClassName: 'w-16 pl-6' },
          { label: 'Store Details', type: 'text' },
          { label: 'Approve Status', type: 'badge' },
          { label: 'Account Status', type: 'toggle' },
          { label: 'Joined Date', type: 'text' },
          { label: 'Actions', type: 'action', headClassName: 'w-16 px-6' },
        ]}
        rows={6}
      />
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="hover:bg-transparent border-gray-100">
            <TableHead className="w-16 font-bold text-gray-600 pl-6">SL</TableHead>
            <TableHead className="font-bold text-gray-600">Store Details</TableHead>
            <TableHead className="font-bold text-gray-600">Approve Status</TableHead>
            <TableHead className="font-bold text-gray-600">Account Status</TableHead>
            <TableHead className="font-bold text-gray-600 font-bold">Joined Date</TableHead>
            <TableHead className="w-16 text-right font-bold text-gray-600 pr-6">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {vendors.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="h-64 text-center">
                <div className="flex flex-col items-center justify-center text-gray-400">
                  <Package size={48} className="mb-4 opacity-20" />
                  <p className="text-lg font-medium">No vendors found</p>
                  <p className="text-sm">Try adjusting your filters</p>
                </div>
              </TableCell>
            </TableRow>
          ) : (
            vendors.map((vendor, index) => (
              <TableRow
                key={vendor.id}
                className="group hover:bg-gray-50/50 transition-colors border-gray-50"
              >
                <TableCell className="font-medium text-gray-400 pl-6">
                  {vendors.length - index}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleFavorite(vendor.id)
                      }}
                      className={`hover:scale-110 transition-transform flex shrink-0 ${vendor.isFavorite ? 'text-amber-500' : 'text-gray-300 hover:text-amber-400'}`}
                      title={vendor.isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                    >
                      <Star size={18} className={vendor.isFavorite ? 'fill-amber-500' : ''} />
                    </button>
                    <Avatar className="h-10 w-10 rounded-xl border-2 border-white shadow-sm ring-1 ring-gray-100 overflow-hidden">
                      <AvatarImage
                        src={
                          vendor.businessLogo ||
                          `https://api.dicebear.com/7.x/initials/svg?seed=${vendor.storeName}`
                        }
                        className="object-cover"
                      />
                      <AvatarFallback className="bg-gray-50 text-gray-400 font-bold uppercase">
                        {vendor.storeName.substring(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-900 group-hover:text-black transition-colors">
                        {vendor.storeName}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                        <Mail size={12} className="text-gray-400" />
                        {vendor.email}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={`rounded-lg px-2.5 py-1 border-0 font-bold text-[10px] uppercase tracking-wider ${
                      vendor.status === 'APPROVED' || vendor.status === 'active'
                        ? 'bg-green-50 text-green-600'
                        : vendor.status === 'REJECTED' || vendor.status === 'suspended'
                          ? 'bg-red-50 text-red-600'
                          : 'bg-amber-50 text-amber-600'
                    }`}
                  >
                    {vendor.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={vendor.isActive}
                      disabled={isToggling && togglingId === vendor.id}
                      onCheckedChange={(checked: boolean) =>
                        onToggleAccountStatus?.(vendor.id, checked)
                      }
                      className="data-[state=checked]:bg-gray-900"
                    />
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        vendor.isActive ? 'text-green-600' : 'text-gray-400'
                      }`}
                    >
                      {vendor.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-500">
                    {format(new Date(vendor.joinedAt), 'dd MMMM yyyy, hh:mm a')}
                  </div>
                </TableCell>
                <TableCell className="text-right pr-6">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className="h-9 w-9 p-0 rounded-lg hover:bg-white hover:shadow-sm border border-transparent hover:border-gray-100 transition-all"
                      >
                        <MoreHorizontal size={18} className="text-gray-400" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="end"
                      className="w-48 rounded-xl p-1 shadow-xl border-gray-100"
                    >
                      <DropdownMenuItem
                        onClick={() => navigate(`/admin/vendors/${vendor.id}`)}
                        className="rounded-lg font-bold text-gray-600 focus:text-gray-900 focus:bg-gray-50 cursor-pointer gap-2 py-2.5"
                      >
                        <Eye size={16} />
                        View Profile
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
  )
}
