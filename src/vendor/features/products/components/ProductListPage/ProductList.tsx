import { Switch } from '@/components/ui/switch'
import { MoreHorizontal, Eye, Edit } from 'lucide-react'
import { Button } from '@/components/ui/button'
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
import { Badge } from '@/components/ui/badge'
import { useNavigate } from 'react-router-dom'

import { type Product } from '../../api/product.api'

interface ProductListProps {
  products: Product[]
  totalCount: number
  page: number
  limit: number
  onToggleStatus?: (id: string, isActive: boolean) => void
  isToggling?: boolean
  togglingId?: string | null
}

export default function ProductList({
  products,
  totalCount,
  page,
  limit,
  onToggleStatus,
  isToggling,
  togglingId,
}: ProductListProps) {
  const navigate = useNavigate()

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="hover:bg-transparent border-gray-100">
            <TableHead className="w-16 font-bold text-gray-600 pl-6">SL</TableHead>
            <TableHead className="font-bold text-gray-600">Product</TableHead>
            <TableHead className="font-bold text-gray-600">Category</TableHead>
            <TableHead className="font-bold text-gray-600">Tax %</TableHead>
            <TableHead className="font-bold text-gray-600">Price</TableHead>
            <TableHead className="font-bold text-gray-600">Stock</TableHead>
            <TableHead className="font-bold text-gray-600">Status</TableHead>
            <TableHead className="w-16 text-right font-bold text-gray-600 pr-6">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="h-100 text-center">
                <div className="flex flex-col items-center justify-center space-y-3 opacity-50">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center">
                    <MoreHorizontal className="w-8 h-8 text-gray-400 rotate-90" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xl font-bold text-gray-900">No products found</p>
                    <p className="text-sm font-medium text-gray-500 max-w-xs mx-auto">
                      Try adjusting your search or filters to find what you're looking for.
                    </p>
                  </div>
                </div>
              </TableCell>
            </TableRow>
          ) : (
            products.map((product, idx) => {
              const primaryImage =
                product.images?.find((img) => img.isPrimary)?.imageUrl ||
                product.images?.[0]?.imageUrl ||
                product.variants?.find((v) => v.isPrimary)?.images?.find((img) => img.isPrimary)
                  ?.imageUrl ||
                product.variants?.find((v) => v.isPrimary)?.images?.[0]?.imageUrl ||
                product.variants?.[0]?.images?.find((img) => img.isPrimary)?.imageUrl ||
                product.variants?.[0]?.images?.[0]?.imageUrl ||
                'https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png'

              const primaryVariant =
                product.variants?.find((v) => v.isPrimary) || product.variants?.[0]
              const displayPrice = product.price || primaryVariant?.price || 0
              const displayStock = product.stock || product.totalStock || primaryVariant?.stock || 0

              return (
                <TableRow
                  key={product.id}
                  className="group hover:bg-gray-50/50 transition-colors border-gray-50"
                >
                  <TableCell className="font-medium text-gray-400 pl-6">
                    {String(totalCount - ((page - 1) * limit + idx)).padStart(2, '0')}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img
                        src={primaryImage}
                        alt=""
                        className="w-12 h-12 rounded-xl object-cover border border-gray-100 shadow-sm group-hover:scale-105 transition-transform"
                      />
                      <span className="font-bold text-gray-900 group-hover:text-black transition-colors">
                        {product.productName}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="secondary"
                      className="bg-gray-100 text-gray-600 border-none font-bold text-[10px] uppercase"
                    >
                      {product.category?.name || 'Uncategorized'}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-black text-gray-900">
                    {product.taxPercentage}% Tax
                  </TableCell>
                  <TableCell className="font-black text-gray-900">
                    ₹{displayPrice?.toLocaleString() || 0}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`text-sm font-bold ${displayStock <= (product.lowStock || 5) ? 'text-rose-500' : 'text-gray-700'}`}
                    >
                      {displayStock || 0} units
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={product.isActive}
                        disabled={isToggling && togglingId === product.id}
                        onCheckedChange={(checked: boolean) =>
                          onToggleStatus?.(product.id, checked)
                        }
                        className="data-[state=checked]:bg-gray-900"
                      />
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider ${product.isActive ? 'text-green-600' : 'text-gray-400'}`}
                      >
                        {product.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right pr-6">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          className="h-8 w-8 p-0 rounded-full hover:bg-white hover:shadow-sm"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="w-48 rounded-xl p-2 shadow-xl border-gray-100"
                      >
                        <DropdownMenuLabel className="text-xs text-gray-400 font-bold uppercase py-2">
                          Actions
                        </DropdownMenuLabel>
                        <DropdownMenuItem
                          onClick={() => navigate(`/vendor/products/${product.id}`)}
                          className="rounded-lg font-medium cursor-pointer flex items-center gap-2"
                        >
                          <Eye size={14} /> View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => navigate(`/vendor/products/edit/${product.id}`)}
                          className="rounded-lg font-medium cursor-pointer flex items-center gap-2"
                        >
                          <Edit size={14} /> Edit Product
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
  )
}
