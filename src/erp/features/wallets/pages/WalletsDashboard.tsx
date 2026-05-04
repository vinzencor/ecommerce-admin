import {
  useWallets,
  useWalletStats,
  useWithdrawalRequests,
  useApproveWithdrawal,
} from '../hooks/useWallets'
import WalletKPIs from '../components/WalletKPIs'
import WalletsTable from '../components/WalletsTable'
import WithdrawalsTable from '../components/WithdrawalsTable'
import { Skeleton } from '@/components/ui/skeleton'
import { WalletCards } from 'lucide-react'
import { toast } from 'sonner'

export default function WalletsDashboard() {
  const { data: wallets, isLoading: walletsLoading } = useWallets()
  const { data: stats, isLoading: statsLoading } = useWalletStats()
  const { data: requests, isLoading: requestsLoading } = useWithdrawalRequests()
  const approveMutation = useApproveWithdrawal()

  const handleApprove = async (id: string) => {
    try {
      await approveMutation.mutateAsync(id)
      toast.success('Withdrawal approved successfully. Vendor payout initiated.')
    } catch {
      toast.error('Failed to process withdrawal approval')
    }
  }

  const isLoading = walletsLoading || statsLoading || requestsLoading

  if (isLoading) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <Skeleton className="h-10 w-64 rounded-xl" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-3xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Skeleton className="h-[500px] w-full rounded-3xl" />
          <Skeleton className="h-[500px] w-full rounded-3xl" />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-200">
              <WalletCards className="text-white" size={20} />
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              Wallets & Settlements
            </h1>
          </div>
          <p className="text-sm text-slate-500 font-medium ml-13">
            Monitor vendor liabilities and approve withdrawal requests
          </p>
        </div>
      </div>

      {/* Overview KPIs */}
      {stats && <WalletKPIs stats={stats} />}

      {/* Main Boards */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h3 className="text-lg font-black text-slate-900 tracking-tight">Withdrawal Requests</h3>
          {requests && (
            <div className="h-[600px] overflow-auto rounded-3xl">
              <WithdrawalsTable requests={requests} onApprove={handleApprove} />
            </div>
          )}
        </div>

        <div className="space-y-6">
          <h3 className="text-lg font-black text-slate-900 tracking-tight">Vendor Directory</h3>
          {wallets && (
            <div className="h-[600px] overflow-auto rounded-3xl">
              <WalletsTable wallets={wallets} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
