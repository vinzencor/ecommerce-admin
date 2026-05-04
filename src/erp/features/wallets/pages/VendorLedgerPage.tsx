import { useParams, useNavigate } from 'react-router-dom'
import { useWalletTransactions, useWallets } from '../hooks/useWallets'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { ArrowLeft, WalletCards, ArrowUpRight, ArrowDownRight, Layers } from 'lucide-react'
import { format } from 'date-fns'

export default function VendorLedgerPage() {
  const { vendorId } = useParams<{ vendorId: string }>()
  const navigate = useNavigate()
  const { data: transactions, isLoading: txLoading } = useWalletTransactions(vendorId)
  const { data: wallets, isLoading: walletsLoading } = useWallets()

  const wallet = wallets?.find((w) => w.vendorId === vendorId)
  const isLoading = txLoading || walletsLoading

  if (isLoading) {
    return (
      <div className="space-y-8 animate-in fade-in py-6">
        <Skeleton className="h-8 w-40 rounded-xl" />
        <Skeleton className="h-40 w-full rounded-3xl" />
        <Skeleton className="h-96 w-full rounded-3xl" />
      </div>
    )
  }

  if (!wallet || !transactions) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <WalletCards size={64} className="text-slate-200 mb-4" />
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Wallet Not Found</h2>
        <p className="text-slate-500 mt-2">The vendor wallet you are looking for does not exist.</p>
        <Button onClick={() => navigate('/erp/wallets')} className="mt-6 rounded-xl">
          Back to Wallets
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate('/erp/wallets')}
            className="w-10 h-10 rounded-xl border-slate-200 hover:bg-slate-50"
          >
            <ArrowLeft size={18} />
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                {wallet.vendorName}
              </h1>
              <span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-sm bg-slate-100 text-slate-600">
                {wallet.vendorId}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Snapshot */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-900 rounded-3xl p-8 relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-64 h-64 bg-indigo-500/20 blur-3xl rounded-full pointer-events-none" />

        <div className="z-10 bg-white/10 rounded-2xl p-6 backdrop-blur-sm border border-white/5">
          <p className="text-[10px] font-black uppercase tracking-widest text-emerald-400 mb-2">
            Available Balance
          </p>
          <h3 className="text-3xl font-black text-white">
            ₹{wallet.availableBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </h3>
        </div>

        <div className="z-10 bg-white/5 rounded-2xl p-6 border border-white/5">
          <p className="text-[10px] font-black uppercase tracking-widest text-amber-400 mb-2">
            Pending Clearance
          </p>
          <h3 className="text-3xl font-black text-white">
            ₹{wallet.pendingClearance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </h3>
        </div>

        <div className="z-10 bg-white/5 rounded-2xl p-6 border border-white/5">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">
            Total Withdrawn
          </p>
          <h3 className="text-3xl font-black text-slate-300">
            ₹{wallet.totalWithdrawn.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </h3>
        </div>
      </div>

      {/* Ledger Table */}
      <div className="space-y-6">
        <h3 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
          <Layers size={20} className="text-indigo-600" /> Financial Ledger
        </h3>

        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="text-left font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 px-6">
                  Transaction
                </th>
                <th className="text-left font-black text-slate-400 uppercase tracking-widest text-[10px] py-6">
                  Type
                </th>
                <th className="text-center font-black text-slate-400 uppercase tracking-widest text-[10px] py-6">
                  Ref ID
                </th>
                <th className="text-right font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 px-6">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {transactions.map((txn) => {
                const isCredit = txn.amount > 0
                return (
                  <tr key={txn.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-5 px-6">
                      <p className="font-bold text-slate-700">{txn.description}</p>
                      <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase mt-1">
                        {format(new Date(txn.date), 'MMM dd, yyyy HH:mm')} &middot; {txn.id}
                      </p>
                    </td>
                    <td className="py-5">
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-sm border ${
                          isCredit
                            ? 'text-emerald-600 bg-emerald-50 border-emerald-100'
                            : 'text-rose-600 bg-rose-50 border-rose-100'
                        }`}
                      >
                        {isCredit ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                        {txn.type.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-5 text-center">
                      {txn.referenceId ? (
                        <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
                          {txn.referenceId}
                        </span>
                      ) : (
                        <span className="text-slate-300">-</span>
                      )}
                    </td>
                    <td
                      className={`py-5 px-6 text-right font-black ${isCredit ? 'text-emerald-600' : 'text-slate-900'}`}
                    >
                      {isCredit ? '+' : ''}₹
                      {txn.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                )
              })}
              {transactions.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-12 text-center text-slate-400 font-medium">
                    No transactions found in this ledger.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
