import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { LayoutGrid, ShoppingCart, Landmark, Activity } from 'lucide-react'
import VendorProducts from './VendorProducts'
import VendorOrders from './VendorOrders'
import VendorPayouts from './VendorPayouts'
import VendorActivityLog from './VendorActivityLog'

export default function VendorActivityTabs() {
  return (
    <Tabs defaultValue="products" className="w-full space-y-6">
      <div className="bg-white p-1.5 rounded-2xl border border-gray-100 shadow-sm w-fit mx-auto md:mx-0">
        <TabsList className="bg-transparent h-12 gap-2">
          <TabsTrigger
            value="products"
            className="px-6 rounded-xl data-[state=active]:bg-gray-900 data-[state=active]:text-white data-[state=active]:shadow-lg font-bold transition-all flex items-center gap-2 h-full"
          >
            <LayoutGrid size={18} />
            Products
          </TabsTrigger>
          <TabsTrigger
            value="orders"
            className="px-6 rounded-xl data-[state=active]:bg-gray-900 data-[state=active]:text-white data-[state=active]:shadow-lg font-bold transition-all flex items-center gap-2 h-full"
          >
            <ShoppingCart size={18} />
            Orders
          </TabsTrigger>
          <TabsTrigger
            value="payouts"
            className="px-6 rounded-xl data-[state=active]:bg-gray-900 data-[state=active]:text-white data-[state=active]:shadow-lg font-bold transition-all flex items-center gap-2 h-full"
          >
            <Landmark size={18} />
            Payout History
          </TabsTrigger>
          <TabsTrigger
            value="activity"
            className="px-6 rounded-xl data-[state=active]:bg-gray-900 data-[state=active]:text-white data-[state=active]:shadow-lg font-bold transition-all flex items-center gap-2 h-full"
          >
            <Activity size={18} />
            Activity Log
          </TabsTrigger>
        </TabsList>
      </div>

      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        <TabsContent value="products" className="outline-none">
          <VendorProducts />
        </TabsContent>
        <TabsContent value="orders" className="outline-none">
          <VendorOrders />
        </TabsContent>
        <TabsContent value="payouts" className="outline-none">
          <VendorPayouts />
        </TabsContent>
        <TabsContent value="activity" className="outline-none mt-6">
          <VendorActivityLog />
        </TabsContent>
      </div>
    </Tabs>
  )
}
