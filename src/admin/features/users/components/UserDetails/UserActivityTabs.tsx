import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ShoppingCart, Heart, Package, Activity } from 'lucide-react'
import UserCart from './UserCart'
import UserWishlist from './UserWishlist'
import UserOrders from './UserOrders'
import UserActivityLog from './UserActivityLog'

export default function UserActivityTabs() {
  return (
    <div className="mt-8">
      <Tabs defaultValue="orders" className="w-full">
        <TabsList className="bg-gray-100/50 p-1 rounded-xl mb-6">
          <TabsTrigger
            value="orders"
            className="rounded-lg px-6 py-2.5 data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm font-bold text-gray-500 transition-all"
          >
            <Package size={16} className="mr-2" />
            Orders
          </TabsTrigger>
          <TabsTrigger
            value="cart"
            className="rounded-lg px-6 py-2.5 data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm font-bold text-gray-500 transition-all"
          >
            <ShoppingCart size={16} className="mr-2" />
            Cart
          </TabsTrigger>
          <TabsTrigger
            value="wishlist"
            className="rounded-lg px-6 py-2.5 data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm font-bold text-gray-500 transition-all"
          >
            <Heart size={16} className="mr-2" />
            Wishlist
          </TabsTrigger>
          <TabsTrigger
            value="activity"
            className="rounded-lg px-6 py-2.5 data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm font-bold text-gray-500 transition-all"
          >
            <Activity size={16} className="mr-2" />
            Activity Log
          </TabsTrigger>
        </TabsList>

        <TabsContent value="orders" className="animate-in fade-in-50 duration-500">
          <UserOrders />
        </TabsContent>
        <TabsContent value="cart" className="animate-in fade-in-50 duration-500">
          <UserCart />
        </TabsContent>
        <TabsContent value="wishlist" className="animate-in fade-in-50 duration-500">
          <UserWishlist />
        </TabsContent>
        <TabsContent value="activity" className="animate-in fade-in-50 duration-500">
          <UserActivityLog />
        </TabsContent>
      </Tabs>
    </div>
  )
}
