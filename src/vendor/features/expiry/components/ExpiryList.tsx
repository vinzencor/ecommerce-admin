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
import { MoreHorizontal, Eye, CalendarDays } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { format } from 'date-fns'
import TableSkeleton from '@/vendor/components/shared/TableSkeleton'

interface ExpiryItem {
  productId: string
  productName: string
  productImage: string | null
  categoryName: string | null
  sku: string
  expiryDate: string
  stock: number
  status: 'Expired' | 'Expiring Soon' | 'Healthy'
}

interface ExpiryListProps {
  items: ExpiryItem[]
  isLoading: boolean
  page: number
  limit: number
  totalCount: number
}

export default function ExpiryList({ items, isLoading, page, limit, totalCount }: ExpiryListProps) {
  const navigate = useNavigate()

  if (isLoading) {
    return (
      <TableSkeleton
        columns={[
          { label: 'SL', type: 'text' },
          { label: 'Product Info', type: 'text' },
          { label: 'SKU', type: 'text' },
          { label: 'Expiry Date', type: 'text' },
          { label: 'Stock', type: 'text' },
          { label: 'Status', type: 'badge' },
          { label: 'Action', type: 'action', headClassName: 'text-right px-6' },
        ]}
        rows={5}
      />
    )
  }

  const getStatusStyle = (status: ExpiryItem['status']) => {
    switch (status) {
      case 'Expired':
        return 'bg-red-50 text-red-600 border-red-100'
      case 'Expiring Soon':
        return 'bg-amber-50 text-amber-600 border-amber-100'
      case 'Healthy':
      default:
        return 'bg-green-50 text-green-600 border-green-100'
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="border-gray-100 hover:bg-transparent">
            <TableHead className="w-16 font-bold text-gray-600 pl-6 h-12">SL</TableHead>
            <TableHead className="font-bold text-gray-600 h-12">Product Info</TableHead>
            <TableHead className="font-bold text-gray-600 h-12">SKU</TableHead>
            <TableHead className="font-bold text-gray-600 h-12 text-center">Expiry Date</TableHead>
            <TableHead className="font-bold text-gray-600 h-12 text-center">Stock</TableHead>
            <TableHead className="font-bold text-gray-600 h-12">Status</TableHead>
            <TableHead className="text-right font-bold text-gray-600 h-12 px-6">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="h-48 text-center text-gray-500 font-medium">
                No products found with expiry information.
              </TableCell>
            </TableRow>
          ) : (
            items.map((item, index) => (
              <TableRow
                key={`${item.productId}-${item.sku}`}
                className="border-gray-50 hover:bg-gray-50/50 transition-colors group"
              >
                <TableCell className="py-4 pl-6 font-medium text-gray-500">
                  {String(totalCount - ((page - 1) * limit + index)).padStart(2, '0')}
                </TableCell>
                <TableCell className="py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gray-50 border border-gray-100 overflow-hidden flex-shrink-0">
                      {item.productImage ? (
                        <img
                          src={item.productImage}
                          alt={item.productName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-300">
                          <Eye size={20} />
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-900 leading-tight">
                        {item.productName}
                      </span>
                      <span className="text-[10px] font-medium text-gray-400 uppercase tracking-tight">
                        {item.categoryName}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-4">
                  <code className="text-xs font-medium bg-gray-50 px-2 py-1 rounded-lg text-gray-600">
                    {item.sku}
                  </code>
                </TableCell>
                <TableCell className="py-4">
                  <div className="flex flex-col items-center text-center">
                    {(() => {
                      const date = new Date(item.expiryDate)
                      const isValidDate = !isNaN(date.getTime())
                      return (
                        <>
                          <span className="font-bold text-gray-900">
                            {isValidDate ? format(date, 'dd MMM, yyyy') : 'N/A'}
                          </span>
                          <div className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-gray-400">
                            <CalendarDays size={12} />
                            {isValidDate ? format(date, 'EEEE') : 'Invalid Date'}
                          </div>
                        </>
                      )
                    })()}
                  </div>
                </TableCell>
                <TableCell className="py-4 text-center">
                  <span className="text-sm font-bold text-gray-900">{item.stock}</span>
                </TableCell>
                <TableCell className="py-4">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusStyle(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>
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
                      className="rounded-2xl border-0 shadow-xl bg-white/95 backdrop-blur-xl p-2 min-w-48"
                    >
                      <DropdownMenuLabel className="text-gray-400 text-[10px] font-black uppercase tracking-widest px-3 py-2">
                        Product Actions
                      </DropdownMenuLabel>
                      <DropdownMenuItem
                        onClick={() => navigate(`/vendor/products/${item.productId}`)}
                        className="rounded-xl px-3 py-2.5 font-bold text-gray-700 focus:bg-gray-50 focus:text-gray-900 cursor-pointer"
                      >
                        <Eye className="mr-2 h-4 w-4 text-blue-500" />
                        View Product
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
