import { Landmark, CheckCircle2, Clock } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'

const payouts = [
  {
    id: 'TXN-9021',
    date: 'Feb 15, 2024',
    amount: '$3,420.00',
    method: 'Bank Transfer',
    status: 'paid',
  },
  {
    id: 'TXN-8842',
    date: 'Feb 01, 2024',
    amount: '$1,250.00',
    method: 'Wire Transfer',
    status: 'paid',
  },
  {
    id: 'TXN-8711',
    date: 'Pending',
    amount: '$540.00',
    method: 'Bank Transfer',
    status: 'processing',
  },
]

export default function VendorPayouts() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-gray-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Landmark size={20} className="text-gray-900" />
          <h3 className="text-lg font-bold text-gray-900">Payout History</h3>
        </div>
        <p className="text-sm font-bold text-gray-500">{payouts.length} Transactions</p>
      </div>

      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="hover:bg-transparent border-gray-100">
            <TableHead className="font-bold text-gray-600 pl-6">Transaction ID</TableHead>
            <TableHead className="font-bold text-gray-600">Date</TableHead>
            <TableHead className="font-bold text-gray-600">Method</TableHead>
            <TableHead className="font-bold text-gray-600">Amount</TableHead>
            <TableHead className="text-right pr-6 font-bold text-gray-600">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {payouts.map((payout) => (
            <TableRow
              key={payout.id}
              className="hover:bg-gray-50/50 transition-colors border-gray-50"
            >
              <TableCell className="font-bold text-gray-900 pl-6">{payout.id}</TableCell>
              <TableCell className="text-sm font-medium text-gray-600">{payout.date}</TableCell>
              <TableCell className="text-sm font-bold text-gray-900 uppercase tracking-tighter text-[10px] bg-gray-50 px-2 py-1 rounded-md w-fit">
                {payout.method}
              </TableCell>
              <TableCell className="text-sm font-bold text-gray-900">{payout.amount}</TableCell>
              <TableCell className="text-right pr-6">
                <Badge
                  variant="secondary"
                  className={`
                    px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider
                    ${
                      payout.status === 'paid'
                        ? 'bg-green-50 text-green-600 border-green-100'
                        : 'bg-amber-50 text-amber-600 border-amber-100'
                    }
                  `}
                >
                  <div className="flex items-center gap-1">
                    {payout.status === 'paid' ? <CheckCircle2 size={10} /> : <Clock size={10} />}
                    {payout.status}
                  </div>
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
