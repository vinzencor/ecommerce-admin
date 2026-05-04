export type TransactionType =
  | 'CREDIT_SALE'
  | 'DEBIT_COMMISSION'
  | 'DEBIT_REFUND'
  | 'WITHDRAWAL_PAYOUT'
export type WithdrawalStatus = 'PENDING' | 'APPROVED' | 'REJECTED'

export interface WalletTransaction {
  id: string
  vendorId: string
  date: string
  type: TransactionType
  amount: number
  description: string
  referenceId?: string // Link to Order ID or Payout ID
}

export interface VendorWallet {
  vendorId: string
  vendorName: string
  availableBalance: number
  pendingClearance: number
  totalWithdrawn: number
  lastUpdated: string
}

export interface WithdrawalRequest {
  id: string
  vendorId: string
  vendorName: string
  amount: number
  requestDate: string
  status: WithdrawalStatus
  bankDetails: {
    accountName: string
    accountNumber: string
    ifsc: string
  }
}

export interface WalletPlatformStats {
  totalPlatformLiability: number
  totalPendingWithdrawals: number
  totalSettledAmount: number
  activeWalletsCount: number
}

// Mock Data
export const MOCK_WALLETS: VendorWallet[] = [
  {
    vendorId: 'VND-001',
    vendorName: 'Tech Haven',
    availableBalance: 84500,
    pendingClearance: 42750,
    totalWithdrawn: 1250000,
    lastUpdated: '2024-03-25T14:30:00Z',
  },
  {
    vendorId: 'VND-012',
    vendorName: 'Smart Appliances',
    availableBalance: 12400,
    pendingClearance: 26220,
    totalWithdrawn: 850000,
    lastUpdated: '2024-03-24T09:15:00Z',
  },
  {
    vendorId: 'VND-045',
    vendorName: 'Style Threads',
    availableBalance: 0,
    pendingClearance: 10560,
    totalWithdrawn: 420000,
    lastUpdated: '2024-03-22T16:45:00Z',
  },
]

export const MOCK_WITHDRAWALS: WithdrawalRequest[] = [
  {
    id: 'REQ-9901',
    vendorId: 'VND-001',
    vendorName: 'Tech Haven',
    amount: 50000,
    requestDate: '2024-03-25T10:00:00Z',
    status: 'PENDING',
    bankDetails: {
      accountName: 'Tech Haven PVT LTD',
      accountNumber: 'XXXX-XXXX-1234',
      ifsc: 'HDFC0001234',
    },
  },
  {
    id: 'REQ-9855',
    vendorId: 'VND-012',
    vendorName: 'Smart Appliances',
    amount: 85000,
    requestDate: '2024-03-20T11:20:00Z',
    status: 'APPROVED',
    bankDetails: {
      accountName: 'Smart Appliances',
      accountNumber: 'XXXX-XXXX-9876',
      ifsc: 'SBIN0009876',
    },
  },
]

export const MOCK_LEDGER: WalletTransaction[] = [
  {
    id: 'TXN-001',
    vendorId: 'VND-001',
    date: '2024-03-24T10:30:00Z',
    type: 'CREDIT_SALE',
    amount: 45000,
    description: 'Sale from Order ORD-2024-9912',
    referenceId: 'ORD-2024-9912',
  },
  {
    id: 'TXN-002',
    vendorId: 'VND-001',
    date: '2024-03-24T10:30:00Z',
    type: 'DEBIT_COMMISSION',
    amount: -2250,
    description: 'Platform Commission (5%) for Order ORD-2024-9912',
    referenceId: 'ORD-2024-9912',
  },
  {
    id: 'TXN-003',
    vendorId: 'VND-001',
    date: '2024-03-15T09:00:00Z',
    type: 'WITHDRAWAL_PAYOUT',
    amount: -125000,
    description: 'Bank Settlement Payout',
    referenceId: 'REQ-9800',
  },
]

export const MOCK_WALLET_STATS: WalletPlatformStats = {
  totalPlatformLiability: 96900,
  totalPendingWithdrawals: 50000,
  totalSettledAmount: 2520000,
  activeWalletsCount: 42,
}

// API Methods
export const walletsApi = {
  getWallets: async (): Promise<VendorWallet[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_WALLETS), 600))
  },
  getWalletTransactions: async (vendorId: string): Promise<WalletTransaction[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Return mock ledger for VND-001, else empty to simulate others
        if (vendorId === 'VND-001') {
          resolve(MOCK_LEDGER)
        } else {
          resolve([])
        }
      }, 500)
    })
  },
  getWithdrawalRequests: async (): Promise<WithdrawalRequest[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_WITHDRAWALS), 600))
  },
  getStats: async (): Promise<WalletPlatformStats> => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_WALLET_STATS), 500))
  },
  approveWithdrawal: async (requestId: string): Promise<WithdrawalRequest> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const req = MOCK_WITHDRAWALS.find((r) => r.id === requestId)
        if (req) {
          resolve({ ...req, status: 'APPROVED' })
        } else {
          reject(new Error('Request not found'))
        }
      }, 700)
    })
  },
}
