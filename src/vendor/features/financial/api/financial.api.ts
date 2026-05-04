// import api from '@/lib/axios'

export interface PayoutStats {
  totalEarnings: number
  pendingPayout: number
  lastPayout: number
  totalOrders: number
}

export interface Payout {
  id: string
  txnId: string
  orderId: string
  orderAmount: number
  commission: number
  netAmount: number
  date: string
  status: 'PENDING' | 'PROCESSING' | 'PAID' | 'FAILED'
  method?: string
  bankDetails?: {
    accountName: string
    accountNumber: string
    ifsc: string
    bankName: string
  }
  remarks?: string
}

export interface PayoutListResponse {
  success: boolean
  message: string
  data: {
    payouts: Payout[]
    pagination: {
      total: number
      page: number
      limit: number
    }
  }
}

export interface PayoutDetailResponse {
  success: boolean
  message: string
  data: Payout
}

export interface PayoutStatsResponse {
  success: boolean
  message: string
  data: PayoutStats
}

export const getPayouts = async (page = 1, limit = 10): Promise<PayoutListResponse> => {
  // const params = new URLSearchParams({
  //   page: String(page),
  //   limit: String(limit),
  //   search,
  //   status,
  // })

  // In a real app, this would be a real endpoint
  // const response = await api.get(`/vendor/payouts?${params.toString()}`)
  // return response.data

  // For now, returning mock data that matches the admin style
  const mockPayouts: Payout[] = [
    {
      id: '1',
      txnId: '#TXN-98234',
      orderId: '#ORD-2001',
      orderAmount: 5000,
      commission: 500,
      netAmount: 4500,
      date: '2024-03-15T10:30:00Z',
      status: 'PAID',
    },
    {
      id: '2',
      txnId: '#TXN-98235',
      orderId: '#ORD-2002',
      orderAmount: 2500,
      commission: 250,
      netAmount: 2250,
      date: '2024-03-16T14:20:00Z',
      status: 'PENDING',
    },
    {
      id: '3',
      txnId: '#TXN-98236',
      orderId: '#ORD-2003',
      orderAmount: 10000,
      commission: 1000,
      netAmount: 9000,
      date: '2024-03-17T09:15:00Z',
      status: 'PROCESSING',
    },
  ]

  return {
    success: true,
    message: 'Payouts fetched successfully',
    data: {
      payouts: mockPayouts,
      pagination: {
        total: mockPayouts.length,
        page,
        limit,
      },
    },
  }
}

export const getPayoutDetail = async (id: string): Promise<PayoutDetailResponse> => {
  // const response = await api.get(`/vendor/payouts/${id}`)
  // return response.data

  return {
    success: true,
    message: 'Payout details fetched successfully',
    data: {
      id: id || '1',
      txnId: '#TXN-98234',
      orderId: '#ORD-2001',
      orderAmount: 5000,
      commission: 500,
      netAmount: 4500,
      date: '2024-03-15T10:30:00Z',
      status: 'PAID',
      method: 'Bank Transfer',
      bankDetails: {
        accountName: 'Tech Electro Pvt Ltd',
        accountNumber: 'XXXX-XXXX-1234',
        ifsc: 'HDFC0001234',
        bankName: 'HDFC Bank',
      },
      remarks: 'Processed successfully to your account.',
    },
  }
}

export const getFinancialStats = async (): Promise<PayoutStatsResponse> => {
  // const response = await api.get('/vendor/financial/stats')
  // return response.data

  return {
    success: true,
    message: 'Financial stats fetched successfully',
    data: {
      totalEarnings: 45890,
      pendingPayout: 12450,
      lastPayout: 4500,
      totalOrders: 156,
    },
  }
}
