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
import TableSkeleton from '@/admin/components/shared/TableSkeleton'
import type { Variant } from '../../api/variant.api'

interface VariantListProps {
  variants: Variant[]
  isLoading: boolean
  isError: boolean
  onEdit: (id: string) => void
  onToggle: (id: string, isActive: boolean) => void
  isToggling?: boolean
  togglingId?: string | null
  totalCount: number
  limit: number
  page: number
}

export default function VariantList({
  variants,
  isLoading,
  isError,
  onEdit,
  onToggle,
  isToggling,
  togglingId,
  totalCount,
  limit,
  page,
}: VariantListProps) {
  if (isLoading) {
    return (
      <TableSkeleton
        rows={10}
        columns={[
          { label: 'SL No', type: 'number', headClassName: 'pl-6' },
          { label: 'Variant Name', type: 'text' },
          { label: 'Display Label', type: 'text' },
          {
            label: 'Input Type',
            type: 'badge',
            headClassName: 'text-center',
            cellClassName: 'text-center',
          },
          {
            label: 'Status',
            type: 'toggle',
            headClassName: 'text-center',
            cellClassName: 'text-center',
          },
          {
            label: 'Actions',
            type: 'action',
            headClassName: 'text-right px-6',
            cellClassName: 'text-right px-6',
          },
        ]}
      />
    )
  }

  if (isError) {
    return (
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-12 flex flex-col items-center justify-center gap-4">
        <p className="text-red-500 font-bold text-lg">Failed to load variants.</p>
        <p className="text-gray-400 font-medium">Please check your connection and try again.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow className="border-gray-100 hover:bg-transparent">
              <TableHead className="w-16 font-bold text-gray-700 h-14 pl-6">SL No</TableHead>
              <TableHead className="font-bold text-gray-700 h-14">Variant Name</TableHead>
              <TableHead className="font-bold text-gray-700 h-14">Display Label</TableHead>
              <TableHead className="font-bold text-gray-700 h-14 text-center">Input Type</TableHead>
              <TableHead className="font-bold text-gray-700 h-14 text-center">Status</TableHead>
              <TableHead className="text-right font-bold text-gray-700 h-14 px-6">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {variants.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-48 text-center text-gray-500 font-medium">
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <Layers className="w-12 h-12 text-gray-200" />
                    <p>No variants found.</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              variants.map((variant, index) => (
                <TableRow
                  key={variant.id}
                  className="border-gray-50 hover:bg-blue-50/30 transition-colors group"
                >
                  <TableCell className="py-4 pl-6 font-medium text-gray-500">
                    {String(totalCount - ((page - 1) * limit + index)).padStart(2, '0')}
                  </TableCell>
                  <TableCell className="py-4 font-bold text-gray-900">{variant.name}</TableCell>
                  <TableCell className="py-4 text-gray-600 font-medium font-inter">
                    {variant.displayLabel}
                  </TableCell>
                  <TableCell className="py-4 text-center">
                    <Badge variant="outline" className="rounded-lg font-bold capitalize px-3">
                      {variant.inputType.toLowerCase()}
                    </Badge>
                  </TableCell>
                  <TableCell className="py-4 text-center">
                    <div className="flex justify-center">
                      <Switch
                        checked={variant.isActive}
                        onCheckedChange={() => onToggle(variant.id, variant.isActive)}
                        disabled={isToggling && togglingId === variant.id}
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
                          Options
                        </DropdownMenuLabel>
                        <DropdownMenuItem
                          onClick={() => onEdit(variant.id)}
                          className="rounded-xl px-3 py-2.5 font-bold text-gray-700 focus:bg-blue-50 focus:text-blue-600 cursor-pointer"
                        >
                          <Edit2 className="mr-2 h-4 w-4" />
                          Edit Variant
                        </DropdownMenuItem>
                        <DropdownMenuItem className="rounded-xl px-3 py-2.5 font-bold text-red-600 focus:bg-red-50 focus:text-red-700 cursor-pointer">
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
    </div>
  )
}
