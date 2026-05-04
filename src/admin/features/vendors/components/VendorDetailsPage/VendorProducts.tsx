import { ExternalLink, Box } from 'lucide-react'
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

const products = [
  {
    id: '1',
    name: 'TechPro Ultra Laptop',
    category: 'Electronics',
    price: '$1,299.00',
    stock: 24,
    status: 'published',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=100&h=100&fit=crop',
  },
  {
    id: '2',
    name: 'Wireless Ergonomic Mouse',
    category: 'Accessories',
    price: '$45.00',
    stock: 120,
    status: 'draft',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=100&h=100&fit=crop',
  },
  {
    id: '3',
    name: 'Smart Desk Lamp',
    category: 'Home Office',
    price: '$79.00',
    stock: 0,
    status: 'out_of_stock',
    image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=100&h=100&fit=crop',
  },
]

export default function VendorProducts() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-gray-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Box size={20} className="text-gray-900" />
          <h3 className="text-lg font-bold text-gray-900">Associated Products</h3>
        </div>
        <p className="text-sm font-bold text-gray-500">{products.length} Products</p>
      </div>

      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="hover:bg-transparent border-gray-100">
            <TableHead className="font-bold text-gray-600 pl-6">Product</TableHead>
            <TableHead className="font-bold text-gray-600">Category</TableHead>
            <TableHead className="font-bold text-gray-600">Stock</TableHead>
            <TableHead className="font-bold text-gray-600">Price</TableHead>
            <TableHead className="font-bold text-gray-600">Status</TableHead>
            <TableHead className="text-right pr-6 font-bold text-gray-600">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow
              key={product.id}
              className="hover:bg-gray-50/50 transition-colors border-gray-50"
            >
              <TableCell className="pl-6">
                <div className="flex items-center gap-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-12 h-12 rounded-lg object-cover border border-gray-100"
                  />
                  <span className="font-bold text-gray-900 text-sm max-w-50 line-clamp-1">
                    {product.name}
                  </span>
                </div>
              </TableCell>
              <TableCell className="text-sm font-medium text-gray-600">
                {product.category}
              </TableCell>
              <TableCell>
                <span
                  className={`text-sm font-bold ${product.stock === 0 ? 'text-red-500' : 'text-gray-900'}`}
                >
                  {product.stock} units
                </span>
              </TableCell>
              <TableCell className="text-sm font-bold text-gray-900">{product.price}</TableCell>
              <TableCell>
                <Badge
                  variant="secondary"
                  className={`
                    px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider
                    ${
                      product.status === 'published'
                        ? 'bg-green-50 text-green-600 border-green-100'
                        : product.status === 'out_of_stock'
                          ? 'bg-red-50 text-red-600 border-red-100'
                          : 'bg-gray-50 text-gray-600 border-gray-100'
                    }
                  `}
                >
                  {product.status.replace('_', ' ')}
                </Badge>
              </TableCell>
              <TableCell className="text-right pr-6">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 rounded-full hover:bg-white hover:shadow-sm"
                >
                  <ExternalLink size={14} className="text-gray-400" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
