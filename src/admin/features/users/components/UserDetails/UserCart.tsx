import { ShoppingCart, ExternalLink } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'

const cartItems = [
  {
    id: '1',
    name: 'Wireless Noise Cancelling Headphones',
    price: '$299.00',
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop',
  },
  {
    id: '2',
    name: 'Smart Watch Series 7',
    price: '$399.00',
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop',
  },
]

export default function UserCart() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-gray-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShoppingCart size={20} className="text-blue-500" />
          <h3 className="text-lg font-bold text-gray-900">Carted Items</h3>
        </div>
        <p className="text-sm font-bold text-gray-500">{cartItems.length} Items</p>
      </div>

      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="hover:bg-transparent border-gray-100">
            <TableHead className="font-bold text-gray-600 pl-6">Product</TableHead>
            <TableHead className="font-bold text-gray-600">Price</TableHead>
            <TableHead className="font-bold text-gray-600">Quantity</TableHead>
            <TableHead className="font-bold text-gray-600">Subtotal</TableHead>
            <TableHead className="text-right pr-6 font-bold text-gray-600">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {cartItems.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="h-40 text-center text-gray-400 font-medium">
                Cart is currently empty
              </TableCell>
            </TableRow>
          ) : (
            cartItems.map((item) => (
              <TableRow
                key={item.id}
                className="hover:bg-gray-50/50 transition-colors border-gray-50"
              >
                <TableCell className="pl-6">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 rounded-lg object-cover border border-gray-100"
                    />
                    <span className="font-bold text-gray-900 text-sm max-w-50 line-clamp-1">
                      {item.name}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-sm font-medium text-gray-600">{item.price}</TableCell>
                <TableCell className="text-sm font-bold text-gray-900">{item.quantity}</TableCell>
                <TableCell className="text-sm font-bold text-blue-600">{item.price}</TableCell>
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
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
