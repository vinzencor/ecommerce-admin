import { Link } from 'react-router-dom'
import { MoreHorizontal, Mail, User as UserIcon, CheckCircle2, XCircle } from 'lucide-react'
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
import { Switch } from '@/components/ui/switch'

import UserListSkeleton from './UserListSkeleton'

interface User {
  id: string
  name: string
  email: string
  role: string
  status: 'active' | 'inactive' | 'blocked'
  createdAt: string
  joinedThisWeek: string
  customId?: string
}

interface UserListProps {
  users: User[]
  totalCount: number
  page?: number
  limit?: number
  isLoading?: boolean
  isUpdating?: (userId: string) => boolean
  onStatusToggle?: (userId: string, currentStatus: boolean) => void
}

export default function UserList({
  users,
  totalCount,
  page = 1,
  limit = users.length,
  isLoading,
  isUpdating,
  onStatusToggle,
}: UserListProps) {
  if (isLoading) {
    return <UserListSkeleton />
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="hover:bg-transparent border-gray-100">
            <TableHead className="w-16 font-bold text-gray-600">SL</TableHead>
            <TableHead className="font-bold text-gray-600">Custom ID</TableHead>
            <TableHead className="font-bold text-gray-600">User Details</TableHead>
            <TableHead className="font-bold text-gray-600">Status</TableHead>
            <TableHead className="font-bold text-gray-600">Joined At</TableHead>
            <TableHead className="w-16 text-right font-bold text-gray-600 pr-6">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="h-64 text-center">
                <div className="flex flex-col items-center justify-center text-gray-400">
                  <UserIcon size={48} className="mb-4 opacity-20" />
                  <p className="text-lg font-medium">No users found</p>
                  <p className="text-sm">Try adjusting your filters</p>
                </div>
              </TableCell>
            </TableRow>
          ) : (
            users.map((user, index) => (
              <TableRow
                key={user.id}
                className="group hover:bg-blue-50/30 transition-colors border-gray-50"
              >
                <TableCell className="font-medium text-gray-400 pl-6">
                  {String(totalCount - ((page - 1) * limit + index)).padStart(2, '0')}
                </TableCell>
                <TableCell>
                  {user.customId ? (
                    <Badge
                      variant="outline"
                      className="rounded-lg font-black text-[10px] uppercase tracking-wider bg-gray-50 border-gray-100 text-gray-600"
                    >
                      #{user.customId}
                    </Badge>
                  ) : (
                    <span className="text-gray-300 text-xs font-bold uppercase tracking-widest italic">
                      N/A
                    </span>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-sm group-hover:scale-110 transition-transform">
                      {user.name.charAt(0)}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {user.name}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                        <Mail size={12} className="text-gray-400" />
                        {user.email}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Switch
                      checked={user.status === 'active'}
                      onCheckedChange={() => onStatusToggle?.(user.id, user.status === 'active')}
                      disabled={isUpdating?.(user.id)}
                    />
                    <Badge
                      variant="secondary"
                      className={`
                        px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider
                        ${
                          user.status === 'active'
                            ? 'bg-green-50 text-green-600 border-green-100'
                            : user.status === 'blocked'
                              ? 'bg-red-50 text-red-600 border-red-100'
                              : 'bg-gray-50 text-gray-600 border-gray-100'
                        }
                      `}
                    >
                      <div className="flex items-center gap-1.5">
                        {user.status === 'active' ? (
                          <CheckCircle2 size={12} />
                        ) : (
                          <XCircle size={12} />
                        )}
                        {user.status}
                      </div>
                    </Badge>
                  </div>
                </TableCell>
                <TableCell className="text-sm font-medium text-gray-500">
                  {user.createdAt
                    ? new Intl.DateTimeFormat('en-GB', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      }).format(new Date(user.createdAt))
                    : 'N/A'}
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
                        User Actions
                      </DropdownMenuLabel>
                      <DropdownMenuItem className="rounded-lg font-medium cursor-pointer" asChild>
                        <Link to={`/admin/users/${user.id}`}>View Profile</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="rounded-lg font-medium cursor-pointer text-blue-600">
                        Edit User
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="rounded-lg font-medium cursor-pointer text-red-600 focus:bg-red-50 focus:text-red-600">
                        Block User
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
