import OrderSummary from '../components/OrderDetailsPage/OrderSummary'
import CustomerProfile from '../components/OrderDetailsPage/CustomerProfile'
import OrderItemsTable from '../components/OrderDetailsPage/OrderItemsTable'
import OrderTimeline from '../components/OrderDetailsPage/OrderTimeline'

// Dummy Data for a Single Order
const DUMMY_ORDER_DETAILS = {
  id: 'ORD-98234',
  orderNumber: '#ORD-98234',
  date: 'March 12, 2024',
  status: 'SHIPPED',
  statusColor: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  customer: {
    name: 'Rahul Sharma',
    email: 'rahul.sharma@example.com',
    phone: '+91 98765 43210',
  },
  shippingAddress: {
    street: '123 Tech Park, Sector 62',
    city: 'Noida',
    state: 'Uttar Pradesh',
    zipCode: '201301',
    country: 'India',
  },
  billingAddress: {
    street: '123 Tech Park, Sector 62',
    city: 'Noida',
    state: 'Uttar Pradesh',
    zipCode: '201301',
    country: 'India',
  },
  items: [
    {
      id: 'it-1',
      productName: 'Premium Wireless Headphones',
      variantName: 'Midnight Black',
      image:
        'https://res.cloudinary.com/dawcgvsju/image/upload/v1773141710/ecommerce/categories/qcz8fnviffazvuhrigdy.jpg',
      price: 2499,
      quantity: 1,
    },
    {
      id: 'it-2',
      productName: 'Pro Watch Series 8',
      variantName: 'Silver Aluminum',
      image:
        'https://res.cloudinary.com/dawcgvsju/image/upload/v1773141631/ecommerce/categories/sevfjtncyz0',
      price: 2100,
      quantity: 1,
    },
  ],
  subtotal: 4599,
  shipping: 0,
  tax: 827.82,
  total: 5426.82,
}

import { useState } from 'react'
import { STATUS_COLORS } from '../constants/order.constants'

export default function OrderDetailsPage() {
  const order = DUMMY_ORDER_DETAILS
  const [currentStatus, setCurrentStatus] = useState(order.status)

  return (
    <div className="mx-auto min-h-screen animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10">
      <OrderSummary
        orderNumber={order.orderNumber}
        date={order.date}
        status={currentStatus}
        statusColor={STATUS_COLORS[currentStatus] || order.statusColor}
        onStatusChange={setCurrentStatus}
      />

      <OrderTimeline />

      <CustomerProfile
        customer={order.customer}
        shippingAddress={order.shippingAddress}
        billingAddress={order.billingAddress}
      />

      <OrderItemsTable
        items={order.items}
        subtotal={order.subtotal}
        shipping={order.shipping}
        tax={order.tax}
        total={order.total}
      />
    </div>
  )
}
