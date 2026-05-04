import { useState, useEffect } from 'react'
import { MoreHorizontal, Edit2, Trash2, Layers } from 'lucide-react'
import { Image as ImageIconLucide } from 'lucide-react'
import { deleteBanner, toggleBannerStatus } from '../../api/banner.api'
import BannerListSkeleton from './BannerListSkeleton'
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

export interface Banner {
  id: string
  title: string
  startDate: string
  endDate: string
  isActive: boolean
  image?: string
  type: string
}

interface BannerListProps {
  onEdit: (id: string) => void
  totalCount: number
  page: number
  limit: number
  banners: Banner[]
  isLoading: boolean
}

export default function BannerList({
  onEdit,
  totalCount,
  page,
  limit,
  banners: initialBanners,
  isLoading,
}: BannerListProps) {
  const [banners, setBanners] = useState<Banner[]>(initialBanners)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    setBanners(initialBanners)
  }, [initialBanners])

  const handleToggle = async (id: string, isActive: boolean) => {
    try {
      await toggleBannerStatus(id, !isActive)

      setBanners((prev) => prev.map((b) => (b.id === id ? { ...b, isActive: !b.isActive } : b)))
      toast.success(`Banner ${!isActive ? 'activated' : 'deactivated'} successfully`)
    } catch (error) {
      console.error(error)
      toast.error('Unable to update banner status')
    }
  }

  const handleDelete = async () => {
    if (!deleteId) return
    setDeleting(true)
    try {
      await deleteBanner(deleteId)
      setBanners((prev) => prev.filter((b) => b.id !== deleteId))
      setDeleteId(null)
      toast.success('Banner deleted successfully')
    } catch (error) {
      console.error('Delete failed', error)
      toast.error('Unable to delete banner')
    } finally {
      setDeleting(false)
    }
  }

  if (isLoading) {
    return <BannerListSkeleton />
  }

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow className="border-gray-100 hover:bg-transparent">
              <TableHead className="w-16 font-bold text-gray-700 h-14 pl-6">SL</TableHead>
              <TableHead className="w-20 font-bold text-gray-700 h-14">Image</TableHead>
              <TableHead className="font-bold text-gray-700 h-14">Banner Title</TableHead>
              <TableHead className="font-bold text-gray-700 h-14">Type</TableHead>
              <TableHead className="font-bold text-gray-700 h-14">Duration</TableHead>
              <TableHead className="font-bold text-gray-700 h-14 text-center">Status</TableHead>
              <TableHead className="text-right font-bold text-gray-700 h-14 px-6">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {banners.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-48 text-center text-gray-500 font-medium">
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <Layers className="w-12 h-12 text-gray-200" />
                    <p>No banners found.</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              banners.map((banner, index) => {
                const startDate = new Date(banner.startDate).toLocaleDateString()
                const endDate = new Date(banner.endDate).toLocaleDateString()

                return (
                  <TableRow
                    key={banner.id}
                    className="border-gray-50 hover:bg-blue-50/30 transition-colors group"
                  >
                    <TableCell className="py-4 pl-6 font-medium text-gray-500">
                      {String(
                        (totalCount ?? banners.length) -
                          ((page - 1) * (limit ?? banners.length) + index)
                      ).padStart(2, '0')}
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 border border-gray-100 shadow-sm flex items-center justify-center">
                        {banner.image ? (
                          <img
                            src={banner.image}
                            alt={banner.title}
                            className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500"
                          />
                        ) : (
                          <ImageIconLucide className="w-5 h-5 text-gray-300" />
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="font-bold text-gray-900">{banner.title}</div>
                    </TableCell>
                    {/* Type */}
                    <TableCell className="py-4">
                      <span className="text-sm font-medium text-gray-700">{banner.type}</span>
                    </TableCell>

                    <TableCell className="py-4">
                      <div className="text-sm font-medium text-gray-700">{startDate}</div>
                      <div className="text-xs text-gray-400 mt-0.5">to {endDate}</div>
                    </TableCell>
                    <TableCell className="py-4 text-center">
                      <div className="flex justify-center">
                        <Switch
                          checked={banner.isActive}
                          onCheckedChange={() => handleToggle(banner.id, banner.isActive)}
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
                            onClick={() => onEdit(banner.id)}
                            className="rounded-xl px-3 py-2.5 font-bold text-gray-700 focus:bg-blue-50 focus:text-blue-600 cursor-pointer"
                          >
                            <Edit2 className="mr-2 h-4 w-4" />
                            Edit Banner
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => setDeleteId(banner.id)}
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
        loading={deleting}
        title="Delete Banner?"
        description="Are you sure you want to delete this banner? This banner will be permanently removed."
      />
    </div>
  )
}
