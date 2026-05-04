import { ExternalLink } from 'lucide-react'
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


export default function TopProductsTable({ products = [] }: { products?: any[] }) {
  const displayProducts = products.map(p => ({
    ...p,
    revenue: `₹${p.revenue.toLocaleString()}`,
    stock: p.stock || 0
  }))

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-white sticky top-0 z-10">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Top Products</h3>
          <p className="text-sm text-gray-500">Highest selling products this period</p>
        </div>
        <Button variant="ghost" size="sm" className="text-blue-600 font-bold hover:bg-blue-50">
          View All <ExternalLink size={14} className="ml-2" />
        </Button>
      </div>

      <div className="flex-1 overflow-x-auto">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow className="hover:bg-transparent border-gray-50">
              <TableHead className="font-bold text-gray-600 pl-6">Product</TableHead>
              <TableHead className="font-bold text-gray-600 text-center">Sales</TableHead>
              <TableHead className="font-bold text-gray-600 text-right">Revenue</TableHead>
              <TableHead className="font-bold text-gray-600 text-right pr-6">Stock Left</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayProducts.map((product) => (
              <TableRow
                key={product.id}
                className="hover:bg-gray-50/50 transition-colors border-gray-50"
              >
                <TableCell className="pl-6">
                  <div className="font-bold text-gray-900">{product.name}</div>
                  <div className="text-xs text-gray-500 font-medium">{product.id}</div>
                </TableCell>
                <TableCell className="text-center font-bold text-gray-700">
                  {product.sales}
                </TableCell>
                <TableCell className="text-right font-bold text-gray-900">
                  {product.revenue}
                </TableCell>
                <TableCell className="text-right pr-6">
                  <Badge
                    variant="secondary"
                    className={`
                      px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider
                      ${
                        product.stock > 10
                          ? 'bg-green-50 text-green-600 border-green-100'
                          : product.stock > 0
                            ? 'bg-amber-50 text-amber-600 border-amber-100'
                            : 'bg-red-50 text-red-600 border-red-100'
                      }
                    `}
                  >
                    {product.stock === 0 ? 'Out of Stock' : `${product.stock} units`}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
