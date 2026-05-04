import { ExternalLink } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'

export default function TopVendorsTable({ vendors = [] }: { vendors?: any[] }) {
  const displayVendors = vendors.map(v => ({
    ...v,
    revenue: `₹${v.revenue.toLocaleString()}`,
    commission: `₹${(v.revenue * 0.1).toLocaleString()}` // Assuming 10% commission
  }))
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-white sticky top-0 z-10">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Top Vendors</h3>
          <p className="text-sm text-gray-500">Highest performing sellers</p>
        </div>
        <Button variant="ghost" size="sm" className="text-blue-600 font-bold hover:bg-blue-50">
          View All <ExternalLink size={14} className="ml-2" />
        </Button>
      </div>

      <div className="flex-1 overflow-x-auto">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow className="hover:bg-transparent border-gray-50">
              <TableHead className="font-bold text-gray-600 pl-6">Vendor Name</TableHead>
              <TableHead className="font-bold text-gray-600 text-right">Revenue Vol.</TableHead>
              <TableHead className="font-bold text-gray-600 text-right pr-6">
                Commission Gen.
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayVendors.map((vendor) => (
              <TableRow
                key={vendor.id}
                className="hover:bg-gray-50/50 transition-colors border-gray-50"
              >
                <TableCell className="pl-6">
                  <div className="font-bold text-gray-900">{vendor.name}</div>
                  <div className="text-xs text-gray-500 font-medium">{vendor.id}</div>
                </TableCell>
                <TableCell className="text-right font-bold text-gray-900">
                  {vendor.revenue}
                </TableCell>
                <TableCell className="text-right font-bold text-purple-600 pr-6">
                  {vendor.commission}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
