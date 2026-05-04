import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { format } from 'date-fns'
import { type VendorWallet } from '../api/wallets.api'
import { Store, ArrowRight, WalletCards } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

interface WalletsTableProps {
  wallets: VendorWallet[]
}

export default function WalletsTable({ wallets }: WalletsTableProps) {
  const navigate = useNavigate()

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-slate-50 bg-slate-50/50 flex items-center gap-3">
        <WalletCards size={18} className="text-slate-400" />
        <h3 className="font-black text-slate-900 tracking-tight">Vendor Balances</h3>
      </div>
      <Table>
        <TableHeader className="bg-slate-50/20">
          <TableRow className="border-slate-100 hover:bg-transparent">
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 px-6">
              Vendor
            </TableHead>
            <TableHead className="font-black text-emerald-600/70 uppercase tracking-widest text-[10px] py-6 text-right">
              Available Balance
            </TableHead>
            <TableHead className="font-black text-amber-600/70 uppercase tracking-widest text-[10px] py-6 text-right">
              Pending Clearance
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 text-right">
              Withdrawn
            </TableHead>
            <TableHead className="font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 text-right px-6">
              Ledger
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {wallets.map((wallet) => (
            <TableRow
              key={wallet.vendorId}
              className="group border-slate-100 hover:bg-slate-50/50 transition-colors cursor-pointer"
              onClick={() => navigate(`/erp/wallets/${wallet.vendorId}`)}
            >
              <TableCell className="py-5 px-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 shrink-0 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                    <Store size={14} />
                  </div>
                  <div>
                    <span className="text-sm font-bold text-slate-700 block">
                      {wallet.vendorName}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">
                      Updated {format(new Date(wallet.lastUpdated), 'MMM dd')}
                    </span>
                  </div>
                </div>
              </TableCell>

              <TableCell className="py-5 text-right">
                <span className="text-sm font-black text-emerald-600">
                  ₹{wallet.availableBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </TableCell>

              <TableCell className="py-5 text-right">
                <span className="text-sm font-black text-amber-600">
                  ₹{wallet.pendingClearance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </TableCell>

              <TableCell className="py-5 text-right">
                <span className="text-sm font-bold text-slate-400">
                  ₹{wallet.totalWithdrawn.toLocaleString('en-IN')}
                </span>
              </TableCell>

              <TableCell className="py-5 text-right px-6">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-full hover:bg-slate-100 text-slate-400 hover:text-indigo-600"
                >
                  <ArrowRight size={16} />
                </Button>
              </TableCell>
            </TableRow>
          ))}
          {wallets.length === 0 && (
            <TableRow>
              <TableCell colSpan={5} className="py-12 text-center text-slate-400 font-medium">
                No active vendor wallets found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
