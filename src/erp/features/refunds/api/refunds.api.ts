export type RefundStatus = 'PENDING' | 'APPROVED' | 'REJECTED'

export interface CustomerDetails {
  name: string
  phone: string
  email: string
}

export interface RefundRequest {
  id: string
  orderId: string
  vendorId: string
  vendorName: string
  customerDetails: CustomerDetails
  amount: number
  reason: string
  status: RefundStatus
  requestDate: string
}

export interface RefundStats {
  totalPendingRefunds: number
  totalRefundedAmount: number
  rejectedRefundsCount: number
}

// Mock Data
export const MOCK_REFUNDS: RefundRequest[] = [
  {
    id: 'RET-2024-9001',
    orderId: 'ORD-2024-8850',
    vendorId: 'VND-001',
    vendorName: 'Tech Haven',
    customerDetails: {
      name: 'Rahul Sharma',
      phone: '+91 9876543210',
      email: 'rahul.s@example.com',
    },
    amount: 12500,
    reason: 'Product defective upon arrival. Screen is shattered.',
    status: 'PENDING',
    requestDate: '2024-03-26T09:15:00Z',
  },
  {
    id: 'RET-2024-8995',
    orderId: 'ORD-2024-8812',
    vendorId: 'VND-012',
    vendorName: 'Smart Appliances',
    customerDetails: {
      name: 'Sneha Patel',
      phone: '+91 9123456780',
      email: 'sneha.p@example.com',
    },
    amount: 8500,
    reason: 'Received wrong item. Ordered Blue, got Black.',
    status: 'APPROVED',
    requestDate: '2024-03-24T14:30:00Z',
  },
  {
    id: 'RET-2024-8980',
    orderId: 'ORD-2024-8790',
    vendorId: 'VND-045',
    vendorName: 'Style Threads',
    customerDetails: {
      name: 'Amit Kumar',
      phone: '+91 9988776655',
      email: 'amit.k@example.com',
    },
    amount: 1200,
    reason: 'Size does not fit. Too small.',
    status: 'REJECTED',
    requestDate: '2024-03-23T11:00:00Z',
  },
]

export const MOCK_REFUND_STATS: RefundStats = {
  totalPendingRefunds: 12500,
  totalRefundedAmount: 450000,
  rejectedRefundsCount: 24,
}

// API Methods
export const refundsApi = {
  getRefunds: async (): Promise<RefundRequest[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_REFUNDS), 600))
  },

  getRefundStats: async (): Promise<RefundStats> => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_REFUND_STATS), 500))
  },

  processRefund: async (
    requestId: string,
    action: 'APPROVE' | 'REJECT'
  ): Promise<RefundRequest> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const req = MOCK_REFUNDS.find((r) => r.id === requestId)
        if (req) {
          resolve({ ...req, status: action === 'APPROVE' ? 'APPROVED' : 'REJECTED' })
        } else {
          reject(new Error('Refund request not found'))
        }
      }, 700)
    })
  },
}
