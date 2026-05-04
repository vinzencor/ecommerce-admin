import { ExternalLink, Tag } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function CouponsImpactTable({ coupons = [] }: { coupons?: any[] }) {
  const displayCoupons = coupons.map(c => ({
    id: c.code,
    name: `${c.discountValue}${c.discountType === 'PERCENTAGE' ? '%' : ' FLAT'} OFF`,
    usage: c.usedCount,
    revenueImpact: 'N/A', // Not tracked in current schema
    status: c.isActive ? 'active' : 'inactive'
  }))
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-white sticky top-0 z-10">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Coupons Impact</h3>
          <p className="text-sm text-gray-500">Performance of promotional campaigns</p>
        </div>
        <Button variant="ghost" size="sm" className="text-blue-600 font-bold hover:bg-blue-50">
          View All <ExternalLink size={14} className="ml-2" />
        </Button>
      </div>

      <div className="flex-1 overflow-x-auto">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow className="hover:bg-transparent border-gray-50">
              <TableHead className="font-bold text-gray-600 pl-6">Coupon</TableHead>
              <TableHead className="font-bold text-gray-600 text-center">Usage Count</TableHead>
              <TableHead className="font-bold text-gray-600 text-right pr-6">
                Revenue Impact
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayCoupons.map((coupon) => (
              <TableRow
                key={coupon.id}
                className="hover:bg-gray-50/50 transition-colors border-gray-50"
              >
                <TableCell className="pl-6">
                  <div className="font-bold text-gray-900 flex items-center gap-2">
                    <Tag size={14} className="text-gray-400" />
                    {coupon.id}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500 font-medium">{coupon.name}</span>
                    <Badge
                      variant="outline"
                      className={`text-[9px] uppercase tracking-wider px-1.5 py-0 border ${coupon.status === 'active' ? 'text-green-600 border-green-200 bg-green-50' : 'text-gray-500 border-gray-200 bg-gray-50'}`}
                    >
                      {coupon.status}
                    </Badge>
                  </div>
                </TableCell>
                <TableCell className="text-center font-bold text-gray-700">
                  {coupon.usage}
                </TableCell>
                <TableCell className="text-right font-bold text-green-600 pr-6">
                  {coupon.revenueImpact}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
