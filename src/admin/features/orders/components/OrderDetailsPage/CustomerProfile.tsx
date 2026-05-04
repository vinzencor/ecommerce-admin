import { Mail, Phone, MapPin, User } from 'lucide-react'

interface Address {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}

interface CustomerProfileProps {
  customer: {
    name: string
    email: string
    phone: string
    avatar?: string
  }
  shippingAddress: Address
  billingAddress: Address
}

export default function CustomerProfile({
  customer,
  shippingAddress,
  billingAddress,
}: CustomerProfileProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      {/* Customer Info Card */}
      <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] flex flex-col gap-4">
        <div className="flex items-center gap-3 text-gray-900 mb-2">
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
            <User size={20} />
          </div>
          <h2 className="font-bold text-lg">Customer</h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gray-100 border border-gray-100 flex items-center justify-center overflow-hidden">
            <User className="w-6 h-6 text-gray-300" />
          </div>
          <div>
            <p className="font-bold text-gray-900 leading-tight">{customer.name}</p>
            <p className="text-sm text-gray-500 font-medium">Customer since 2023</p>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <div className="flex items-center gap-3 text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors cursor-pointer group">
            <Mail size={16} className="text-gray-400 group-hover:text-blue-600" />
            {customer.email}
          </div>
          <div className="flex items-center gap-3 text-sm font-medium text-gray-600">
            <Phone size={16} className="text-gray-400" />
            {customer.phone}
          </div>
        </div>
      </div>

      {/* Shipping Address */}
      <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] flex flex-col gap-4">
        <div className="flex items-center gap-3 text-gray-900 mb-2">
          <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600">
            <MapPin size={20} />
          </div>
          <h2 className="font-bold text-lg">Shipping Address</h2>
        </div>

        <div className="text-sm font-medium text-gray-600 leading-relaxed">
          <p className="font-bold text-gray-900 mb-1">{customer.name}</p>
          <p>{shippingAddress.street}</p>
          <p>
            {shippingAddress.city}, {shippingAddress.state} {shippingAddress.zipCode}
          </p>
          <p>{shippingAddress.country}</p>
        </div>
      </div>

      {/* Billing Address */}
      <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] flex flex-col gap-4">
        <div className="flex items-center gap-3 text-gray-900 mb-2">
          <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
            <MapPin size={20} />
          </div>
          <h2 className="font-bold text-lg">Billing Address</h2>
        </div>

        <div className="text-sm font-medium text-gray-600 leading-relaxed">
          <p className="font-bold text-gray-900 mb-1">{customer.name}</p>
          <p>{billingAddress.street}</p>
          <p>
            {billingAddress.city}, {billingAddress.state} {billingAddress.zipCode}
          </p>
          <p>{billingAddress.country}</p>
        </div>
      </div>
    </div>
  )
}
