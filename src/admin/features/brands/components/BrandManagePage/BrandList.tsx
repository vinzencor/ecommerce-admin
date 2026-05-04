import { useState, useEffect } from 'react'
import { MoreHorizontal, Edit2, Trash2, Tag, CheckCircle2, XCircle } from 'lucide-react'
import { useUpdateBrandStatus } from '../../hooks/useBrands'
import { deleteBrand as apiDeleteBrand } from '../../api/brand.api'
import BrandListSkeleton from './BrandListSkeleton'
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
import { Badge } from '@/components/ui/badge'
import DeleteConfirmationModal from '@/admin/components/shared/DeleteConfirmationModal'
import type { Brand } from '../../schemas/brand.schema'

interface BrandListProps {
  onEdit: (id: string) => void
  brands: Brand[]
  isLoading: boolean
  page: number
  limit: number
  totalCount: number
}

export default function BrandList({
  onEdit,
  brands: initialBrands,
  isLoading,
  page,
  limit,
  totalCount,
}: BrandListProps) {
  const [brands, setBrands] = useState<Brand[]>(initialBrands)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)

  const { mutateAsync: updateStatus, isPending: isToggling } = useUpdateBrandStatus()

  useEffect(() => {
    setBrands(initialBrands)
  }, [initialBrands])

  const handleToggle = async (id: string, currentIsActive: boolean) => {
    try {
      await updateStatus({ id, isActive: !currentIsActive })
    } catch (error) {
      console.error(error)
      toast.error('Unable to update brand status')
    }
  }

  const handleDelete = async () => {
    if (!deleteId) return
    setDeleting(true)
    try {
      await apiDeleteBrand(deleteId)
      setBrands((prev) => prev.filter((b) => b.id !== deleteId))
      setDeleteId(null)
      toast.success('Brand deleted successfully')
    } catch (error) {
      console.error('Delete failed', error)
      toast.error('Unable to delete brand')
    } finally {
      setDeleting(false)
    }
  }

  if (isLoading) {
    return <BrandListSkeleton />
  }

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow className="border-gray-100 hover:bg-transparent">
              <TableHead className="w-16 font-bold text-gray-700 h-14 pl-6">SL</TableHead>
              <TableHead className="w-20 font-bold text-gray-700 h-14">Logo</TableHead>
              <TableHead className="font-bold text-gray-700 h-14">Brand Name</TableHead>
              <TableHead className="font-bold text-gray-700 h-14">Category</TableHead>
              <TableHead className="font-bold text-gray-700 h-14 text-center">Status</TableHead>
              <TableHead className="text-right font-bold text-gray-700 h-14 px-6">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {brands.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-48 text-center text-gray-500 font-medium">
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <Tag className="w-12 h-12 text-gray-200" />
                    <p>No brands found.</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              brands.map((brand, index) => (
                <TableRow
                  key={brand.id}
                  className="border-gray-50 hover:bg-indigo-50/30 transition-colors group"
                >
                  <TableCell className="py-4 pl-6 font-medium text-gray-500">
                    {String(totalCount - ((page - 1) * limit + index)).padStart(2, '0')}
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-50 border border-gray-100 shadow-sm flex items-center justify-center">
                      {brand.image ? (
                        <img
                          src={brand.image}
                          alt={brand.brandName}
                          className="w-full h-full object-contain p-1 transition-transform group-hover:scale-110 duration-500"
                        />
                      ) : (
                        <Tag className="w-5 h-5 text-gray-300" />
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="font-bold text-gray-900">{brand.brandName}</div>
                  </TableCell>
                  <TableCell className="py-4">
                    <span className="text-sm font-medium text-gray-700">{brand.category}</span>
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="flex flex-col items-center gap-2">
                      <Switch
                        checked={brand.isActive}
                        onCheckedChange={() => handleToggle(brand.id, brand.isActive)}
                        disabled={isToggling}
                        className="data-[state=checked]:bg-green-500 scale-90"
                      />
                      <Badge
                        variant="secondary"
                        className={`
                          px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider
                          ${
                            brand.isActive
                              ? 'bg-green-50 text-green-600 border-green-100'
                              : 'bg-gray-50 text-gray-600 border-gray-100'
                          }
                        `}
                      >
                        <div className="flex items-center gap-1">
                          {brand.isActive ? <CheckCircle2 size={10} /> : <XCircle size={10} />}
                          {brand.isActive ? 'Active' : 'Inactive'}
                        </div>
                      </Badge>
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
                          onClick={() => onEdit(brand.id)}
                          className="rounded-xl px-3 py-2.5 font-bold text-gray-700 focus:bg-indigo-50 focus:text-indigo-600 cursor-pointer"
                        >
                          <Edit2 className="mr-2 h-4 w-4" />
                          Edit Brand
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => setDeleteId(brand.id)}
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
        title="Delete Brand?"
        description="Are you sure you want to delete this brand? This action cannot be undone."
      />
    </div>
  )
}
