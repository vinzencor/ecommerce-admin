export interface CommissionRecord {
  id: string
  vendorId: string
  vendorName: string
  orderId: string
  saleAmount: number
  category: string
  commissionRate: number // Percentage
  erpCut: number
  vendorPayout: number
  status: 'PENDING' | 'PAID'
  date: string
}

export interface CommissionStats {
  totalRevenue: number
  totalPendingPayouts: number
  avgCommissionRate: number
  totalVendorsActive: number
}

export interface CommissionRate {
  category: string
  rate: number
}

const MOCK_RATES: CommissionRate[] = [
  { category: 'Electronics', rate: 5 },
  { category: 'Fashion', rate: 12 },
  { category: 'Home & Kitchen', rate: 8 },
  { category: 'Beauty', rate: 15 },
  { category: 'Books', rate: 10 },
  { category: 'Toys', rate: 10 },
]

export const MOCK_COMMISSIONS: CommissionRecord[] = [
  {
    id: 'COM-8021',
    vendorId: 'VND-001',
    vendorName: 'Tech Haven',
    orderId: 'ORD-9912',
    saleAmount: 45000,
    category: 'Electronics',
    commissionRate: 5,
    erpCut: 2250,
    vendorPayout: 42750,
    status: 'PENDING',
    date: '2024-03-24T10:30:00Z',
  },
  {
    id: 'COM-8022',
    vendorId: 'VND-045',
    vendorName: 'Style Threads',
    orderId: 'ORD-9915',
    saleAmount: 12000,
    category: 'Fashion',
    commissionRate: 12,
    erpCut: 1440,
    vendorPayout: 10560,
    status: 'PAID',
    date: '2024-03-24T09:15:00Z',
  },
  {
    id: 'COM-8023',
    vendorId: 'VND-012',
    vendorName: 'Smart Appliances',
    orderId: 'ORD-9918',
    saleAmount: 28500,
    category: 'Home & Kitchen',
    commissionRate: 8,
    erpCut: 2280,
    vendorPayout: 26220,
    status: 'PENDING',
    date: '2024-03-23T16:45:00Z',
  },
  {
    id: 'COM-8024',
    vendorId: 'VND-088',
    vendorName: 'Glow Cosmetics',
    orderId: 'ORD-9922',
    saleAmount: 4500,
    category: 'Beauty',
    commissionRate: 15,
    erpCut: 675,
    vendorPayout: 3825,
    status: 'PAID',
    date: '2024-03-23T11:20:00Z',
  },
  {
    id: 'COM-8025',
    vendorId: 'VND-001',
    vendorName: 'Tech Haven',
    orderId: 'ORD-9925',
    saleAmount: 18000,
    category: 'Electronics',
    commissionRate: 5,
    erpCut: 900,
    vendorPayout: 17100,
    status: 'PENDING',
    date: '2024-03-22T14:10:00Z',
  },
]

export const MOCK_STATS: CommissionStats = {
  totalRevenue: 145000,
  totalPendingPayouts: 86070,
  avgCommissionRate: 10.5,
  totalVendorsActive: 42,
}

export const commissionsApi = {
  getCommissions: async (): Promise<CommissionRecord[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_COMMISSIONS), 600))
  },
  getStats: async (): Promise<CommissionStats> => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_STATS), 600))
  },
  getRates: async (): Promise<CommissionRate[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_RATES), 400))
  },
  markAsPaid: async (id: string): Promise<CommissionRecord> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const record = MOCK_COMMISSIONS.find((c) => c.id === id)
        if (record) {
          resolve({ ...record, status: 'PAID' })
        } else {
          resolve({} as CommissionRecord)
        }
      }, 500)
    })
  },
}
