export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'RETURNED'
export type PaymentStatus = 'PAID' | 'PENDING' | 'FAILED' | 'COD'

export interface VendorOrderSplit {
  vendorId: string
  vendorName: string
  items: OrderItem[]
  subtotal: number
  vendorCut: number
  erpCut: number
}

export interface OrderItem {
  productId: string
  productName: string
  sku: string
  quantity: number
  unitPrice: number
  totalPrice: number
}

export interface CustomerDetails {
  id: string
  name: string
  email: string
  phone: string
  shippingAddress: string
}

export interface Order {
  id: string
  date: string
  customer: CustomerDetails
  items: OrderItem[]
  totalAmount: number
  paymentStatus: PaymentStatus
  orderStatus: OrderStatus
  vendorSplit: VendorOrderSplit[]
}

export interface OrderStats {
  totalOrders: number
  pendingFulfillment: number
  delivered30d: number
  returnRequests: number
}

// Mock Data
export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-2024-9912',
    date: '2024-03-24T10:30:00Z',
    customer: {
      id: 'CUST-001',
      name: 'Rohan Sharma',
      email: 'rohan.sharma@example.com',
      phone: '+91 9876543210',
      shippingAddress: '123 Tech Park, Bangalore, Karnataka 560001',
    },
    items: [
      {
        productId: 'PROD-1',
        productName: 'Sony WH-1000XM5',
        sku: 'SONY-WH5-BLK',
        quantity: 1,
        unitPrice: 29990,
        totalPrice: 29990,
      },
      {
        productId: 'PROD-2',
        productName: 'Logitech MX Master 3S',
        sku: 'LOGI-MX3S-GRY',
        quantity: 2,
        unitPrice: 7505,
        totalPrice: 15010,
      },
    ],
    totalAmount: 45000,
    paymentStatus: 'PAID',
    orderStatus: 'DELIVERED',
    vendorSplit: [
      {
        vendorId: 'VND-001',
        vendorName: 'Tech Haven',
        items: [
          {
            productId: 'PROD-1',
            productName: 'Sony WH-1000XM5',
            sku: 'SONY-WH5-BLK',
            quantity: 1,
            unitPrice: 29990,
            totalPrice: 29990,
          },
          {
            productId: 'PROD-2',
            productName: 'Logitech MX Master 3S',
            sku: 'LOGI-MX3S-GRY',
            quantity: 2,
            unitPrice: 7505,
            totalPrice: 15010,
          },
        ],
        subtotal: 45000,
        erpCut: 2250, // 5%
        vendorCut: 42750,
      },
    ],
  },
  {
    id: 'ORD-2024-9913',
    date: '2024-03-24T14:45:00Z',
    customer: {
      id: 'CUST-002',
      name: 'Priya Patel',
      email: 'priya.patel@example.com',
      phone: '+91 9123456780',
      shippingAddress: '45 Lotus Residency, Mumbai, Maharashtra 400050',
    },
    items: [
      {
        productId: 'PROD-3',
        productName: 'Cotton Slim Fit Shirt',
        sku: 'FASH-SHIRT-M-BLU',
        quantity: 3,
        unitPrice: 1500,
        totalPrice: 4500,
      },
      {
        productId: 'PROD-4',
        productName: 'Leather Crossbody Bag',
        sku: 'FASH-BAG-BRN',
        quantity: 1,
        unitPrice: 7500,
        totalPrice: 7500,
      },
    ],
    totalAmount: 12000,
    paymentStatus: 'COD',
    orderStatus: 'PENDING',
    vendorSplit: [
      {
        vendorId: 'VND-045',
        vendorName: 'Style Threads',
        items: [
          {
            productId: 'PROD-3',
            productName: 'Cotton Slim Fit Shirt',
            sku: 'FASH-SHIRT-M-BLU',
            quantity: 3,
            unitPrice: 1500,
            totalPrice: 4500,
          },
          {
            productId: 'PROD-4',
            productName: 'Leather Crossbody Bag',
            sku: 'FASH-BAG-BRN',
            quantity: 1,
            unitPrice: 7500,
            totalPrice: 7500,
          },
        ],
        subtotal: 12000,
        erpCut: 1440, // 12%
        vendorCut: 10560,
      },
    ],
  },
  {
    id: 'ORD-2024-9914',
    date: '2024-03-25T09:10:00Z',
    customer: {
      id: 'CUST-003',
      name: 'Vivek Singh',
      email: 'vivek.singh@example.com',
      phone: '+91 9988776655',
      shippingAddress: 'Villa 12, Palm Meadows, Delhi 110020',
    },
    items: [
      {
        productId: 'PROD-5',
        productName: 'Samsung 43" Smart TV',
        sku: 'SAM-TV-43-4K',
        quantity: 1,
        unitPrice: 28500,
        totalPrice: 28500,
      },
    ],
    totalAmount: 28500,
    paymentStatus: 'PAID',
    orderStatus: 'SHIPPED',
    vendorSplit: [
      {
        vendorId: 'VND-012',
        vendorName: 'Smart Appliances',
        items: [
          {
            productId: 'PROD-5',
            productName: 'Samsung 43" Smart TV',
            sku: 'SAM-TV-43-4K',
            quantity: 1,
            unitPrice: 28500,
            totalPrice: 28500,
          },
        ],
        subtotal: 28500,
        erpCut: 2280, // 8%
        vendorCut: 26220,
      },
    ],
  },
  {
    id: 'ORD-2024-9915',
    date: '2024-03-25T11:20:00Z',
    customer: {
      id: 'CUST-004',
      name: 'Anjali Desai',
      email: 'anjali.d@example.com',
      phone: '+91 9776655443',
      shippingAddress: 'Apt 4B, Sunrise Towers, Pune, Maharashtra 411001',
    },
    items: [
      {
        productId: 'PROD-6',
        productName: 'Organic Skincare Set',
        sku: 'GLOW-ORG-SET',
        quantity: 1,
        unitPrice: 4500,
        totalPrice: 4500,
      },
    ],
    totalAmount: 4500,
    paymentStatus: 'FAILED',
    orderStatus: 'CANCELLED',
    vendorSplit: [
      {
        vendorId: 'VND-088',
        vendorName: 'Glow Cosmetics',
        items: [
          {
            productId: 'PROD-6',
            productName: 'Organic Skincare Set',
            sku: 'GLOW-ORG-SET',
            quantity: 1,
            unitPrice: 4500,
            totalPrice: 4500,
          },
        ],
        subtotal: 4500,
        erpCut: 675, // 15%
        vendorCut: 3825,
      },
    ],
  },
]

export const MOCK_ORDER_STATS: OrderStats = {
  totalOrders: 1425,
  pendingFulfillment: 64,
  delivered30d: 980,
  returnRequests: 12,
}

// API Methods
export const ordersApi = {
  getOrders: async (): Promise<Order[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_ORDERS), 600))
  },
  getOrderById: async (id: string): Promise<Order | null> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const order = MOCK_ORDERS.find((o) => o.id === id) || null
        resolve(order)
      }, 500)
    })
  },
  getStats: async (): Promise<OrderStats> => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_ORDER_STATS), 500))
  },
  updateOrderStatus: async (id: string, status: OrderStatus): Promise<Order> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const order = MOCK_ORDERS.find((o) => o.id === id)
        if (order) {
          // In a real app we'd mutate DB, here we simulate response
          resolve({ ...order, orderStatus: status })
        } else {
          reject(new Error('Order not found'))
        }
      }, 600)
    })
  },
}
