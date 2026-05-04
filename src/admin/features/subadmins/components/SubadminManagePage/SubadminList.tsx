import { Link } from 'react-router-dom'
import {
  MoreHorizontal,
  Mail,
  ShieldAlert,
  Users,
  CheckCircle2,
  XCircle,
  Clock,
} from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export interface Subadmin {
  id: string
  name: string
  email: string
  role: string
  status: 'active' | 'inactive' | 'suspended'
  joinedAt: string
}

interface SubadminListProps {
  subadmins: Subadmin[]
  isLoading?: boolean
  page: number
  limit: number
  totalCount: number
}

export default function SubadminList({
  subadmins,
  isLoading,
  page,
  limit,
  totalCount,
}: SubadminListProps) {
  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
        <div className="animate-spin w-8 h-8 border-4 border-gray-900 border-t-transparent rounded-full mx-auto mb-4" />
        <p className="text-gray-500 font-medium">Loading subadmins...</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="hover:bg-transparent border-gray-100">
            <TableHead className="w-16 font-bold text-gray-600 pl-6">SL</TableHead>
            <TableHead className="font-bold text-gray-600">Subadmin Details</TableHead>
            <TableHead className="font-bold text-gray-600">Role</TableHead>
            <TableHead className="font-bold text-gray-600">Status</TableHead>
            <TableHead className="font-bold text-gray-600">Joined Date</TableHead>
            <TableHead className="w-16 text-right font-bold text-gray-600 pr-6">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {subadmins.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="h-64 text-center">
                <div className="flex flex-col items-center justify-center text-gray-400">
                  <Users size={48} className="mb-4 opacity-20" />
                  <p className="text-lg font-medium">No subadmins found</p>
                  <p className="text-sm">Try adjusting your filters</p>
                </div>
              </TableCell>
            </TableRow>
          ) : (
            subadmins.map((subadmin, index) => (
              <TableRow
                key={subadmin.id}
                className="group hover:bg-gray-50/50 transition-colors border-gray-50"
              >
                <TableCell className="font-medium text-gray-400 pl-6">
                  {String(totalCount - ((page - 1) * limit + index)).padStart(2, '0')}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gray-900 flex items-center justify-center text-white font-bold text-sm shadow-sm group-hover:scale-110 transition-transform">
                      {subadmin.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-900 group-hover:text-black transition-colors capitalize">
                        {subadmin.name}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                        <Mail size={12} className="text-gray-400" />
                        {subadmin.email}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-sm font-semibold text-gray-700 capitalize">
                    {subadmin.role}
                  </span>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    className={`
                      px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider
                      ${
                        subadmin.status === 'active'
                          ? 'bg-green-50 text-green-600 border-green-100'
                          : subadmin.status === 'inactive'
                            ? 'bg-gray-100 text-gray-600 border-gray-200'
                            : 'bg-red-50 text-red-600 border-red-100'
                      }
                    `}
                  >
                    <div className="flex items-center gap-1.5">
                      {subadmin.status === 'active' ? (
                        <CheckCircle2 size={12} />
                      ) : subadmin.status === 'inactive' ? (
                        <Clock size={12} />
                      ) : (
                        <XCircle size={12} />
                      )}
                      {subadmin.status}
                    </div>
                  </Badge>
                </TableCell>
                <TableCell className="text-sm font-medium text-gray-500">
                  {subadmin.joinedAt}
                </TableCell>
                <TableCell className="text-right pr-6">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className="h-8 w-8 p-0 rounded-full hover:bg-white hover:shadow-sm"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48 rounded-xl p-2">
                      <DropdownMenuLabel className="text-xs text-gray-400 font-bold uppercase py-2">
                        Subadmin Actions
                      </DropdownMenuLabel>
                      <DropdownMenuItem
                        className="rounded-lg font-medium cursor-pointer text-gray-900"
                        asChild
                      >
                        <Link to={`/admin/subadmins/edit/${subadmin.id}`}>Edit Profile</Link>
                      </DropdownMenuItem>
                      {subadmin.status === 'active' ? (
                        <DropdownMenuItem className="rounded-lg font-medium cursor-pointer text-gray-900">
                          Deactivate Account
                        </DropdownMenuItem>
                      ) : (
                        <DropdownMenuItem className="rounded-lg font-medium cursor-pointer text-gray-900">
                          Activate Account
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="rounded-lg font-medium cursor-pointer text-red-600 focus:bg-red-50 focus:text-red-600">
                        <ShieldAlert size={14} className="mr-2" /> Suspend
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
