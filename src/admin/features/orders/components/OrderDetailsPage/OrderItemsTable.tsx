import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { ImageIcon as ImageIconLucide } from 'lucide-react'

interface OrderItem {
  id: string
  productName: string
  variantName: string
  image: string
  price: number
  quantity: number
}

interface OrderItemsTableProps {
  items: OrderItem[]
  subtotal: number
  shipping: number
  tax: number
  total: number
}

export default function OrderItemsTable({
  items,
  subtotal,
  shipping,
  tax,
  total,
}: OrderItemsTableProps) {
  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden mb-8">
      <div className="p-6 border-b border-gray-50 flex items-center justify-between">
        <h2 className="font-bold text-lg text-gray-900">Items Ordered</h2>
        <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">
          {items.length} Items
        </span>
      </div>

      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="border-gray-100 hover:bg-transparent">
            <TableHead className="font-bold text-gray-700 h-14 pl-6">Product</TableHead>
            <TableHead className="font-bold text-gray-700 h-14 text-center">Price</TableHead>
            <TableHead className="font-bold text-gray-700 h-14 text-center">Quantity</TableHead>
            <TableHead className="text-right font-bold text-gray-700 h-14 px-6">Total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow
              key={item.id}
              className="border-gray-50 hover:bg-blue-50/10 transition-colors group"
            >
              <TableCell className="py-4 pl-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-100 border border-gray-100 shadow-sm flex items-center justify-center shrink-0">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.productName}
                        className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500"
                      />
                    ) : (
                      <ImageIconLucide className="w-6 h-6 text-gray-300" />
                    )}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {item.productName}
                    </p>
                    <p className="text-sm text-gray-500 font-medium">Variant: {item.variantName}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="py-4 text-center font-bold text-gray-900">
                ₹{item.price.toLocaleString()}
              </TableCell>
              <TableCell className="py-4 text-center font-bold text-gray-500">
                × {item.quantity}
              </TableCell>
              <TableCell className="py-4 text-right px-6 font-bold text-gray-900">
                ₹{(item.price * item.quantity).toLocaleString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="p-8 bg-gray-50/30 flex justify-end">
        <div className="w-full max-w-72 space-y-3">
          <div className="flex justify-between text-sm font-medium text-gray-500">
            <span>Subtotal</span>
            <span className="font-bold text-gray-900">₹{subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm font-medium text-gray-500">
            <span>Shipping</span>
            <span className="font-bold text-gray-900">₹{shipping.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm font-medium text-gray-500">
            <span>Estimated Tax (18%)</span>
            <span className="font-bold text-gray-900">₹{tax.toLocaleString()}</span>
          </div>
          <div className="pt-3 border-t border-gray-200 flex justify-between items-center">
            <span className="text-lg font-bold text-gray-900">Order Total</span>
            <span className="text-2xl font-black text-gray-900">₹{total.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
