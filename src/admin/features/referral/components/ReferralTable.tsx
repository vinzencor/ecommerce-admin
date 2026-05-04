import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

const DUMMY_REFERRALS = [
  {
    id: '1',
    referrer: 'Rahul Sharma',
    friend: 'Sneha Gupta',
    status: 'SUCCESSFUL',
    reward: 500,
    date: 'Mar 20, 2024',
  },
  {
    id: '2',
    referrer: 'Priya Patel',
    friend: 'Amit Singh',
    status: 'PENDING',
    reward: 500,
    date: 'Mar 22, 2024',
  },
  {
    id: '3',
    referrer: 'John Doe',
    friend: 'Jane Smith',
    status: 'SUCCESSFUL',
    reward: 250,
    date: 'Mar 18, 2024',
  },
  {
    id: '4',
    referrer: 'Alice Johnson',
    friend: 'Bob Wilson',
    status: 'EXPIRED',
    reward: 0,
    date: 'Mar 15, 2024',
  },
  {
    id: '5',
    referrer: 'Vikram Mehta',
    friend: 'Anjali Das',
    status: 'SUCCESSFUL',
    reward: 500,
    date: 'Mar 21, 2024',
  },
]

interface ReferralTableProps {
  searchTerm: string
  statusFilter: string
}

export default function ReferralTable({ searchTerm, statusFilter }: ReferralTableProps) {
  const filteredReferrals = DUMMY_REFERRALS.filter((referral) => {
    const matchesSearch =
      referral.referrer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      referral.friend.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || referral.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden">
      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="border-gray-100 hover:bg-transparent">
            <TableHead className="font-bold text-gray-700 h-14 pl-6">Referrer</TableHead>
            <TableHead className="font-bold text-gray-700 h-14">Referred Friend</TableHead>
            <TableHead className="font-bold text-gray-700 h-14">Date</TableHead>
            <TableHead className="font-bold text-gray-700 h-14">Status</TableHead>
            <TableHead className="font-bold text-gray-700 h-14 text-right pr-6">Reward</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredReferrals.map((referral) => (
            <TableRow key={referral.id} className="hover:bg-gray-50/50 transition-colors">
              <TableCell className="font-medium text-gray-900">{referral.referrer}</TableCell>
              <TableCell className="text-gray-600">{referral.friend}</TableCell>
              <TableCell className="text-gray-500 whitespace-nowrap">{referral.date}</TableCell>
              <TableCell>
                <Badge
                  variant="secondary"
                  className={
                    referral.status === 'SUCCESSFUL'
                      ? 'bg-green-50 text-green-700 border-green-100'
                      : referral.status === 'PENDING'
                        ? 'bg-amber-50 text-amber-700 border-amber-100'
                        : 'bg-gray-50 text-gray-700 border-gray-100'
                  }
                >
                  {referral.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right font-semibold text-gray-900">
                ₹{referral.reward}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
