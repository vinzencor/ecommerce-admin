import { useNavigate } from 'react-router-dom'
import { MoreHorizontal, MessageSquare } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export interface SupportTicket {
  id: string
  subject: string
  user: {
    name: string
    email: string
  }
  status: 'OPEN' | 'IN_PROGRESS' | 'CLOSED'
  priority: 'LOW' | 'MEDIUM' | 'HIGH'
  createdAt: string
}

interface SupportListProps {
  tickets: SupportTicket[]
  page: number
  limit: number
  totalCount: number
}

export default function SupportList({ tickets, page, limit, totalCount }: SupportListProps) {
  const navigate = useNavigate()

  const handleView = (id: string) => {
    navigate(`/admin/support/create?id=${id}`)
  }

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden">
      <Table>
        {/*  Header (same style as notification) */}
        <TableHeader className="bg-gray-50/50">
          <TableRow className="border-gray-100 hover:bg-transparent">
            <TableHead className="w-16 font-bold text-gray-700 h-14 pl-6">SL</TableHead>
            <TableHead className="font-bold text-gray-700 h-14">Support</TableHead>
            <TableHead className="font-bold text-gray-700 h-14 text-center">Status</TableHead>
            <TableHead className="font-bold text-gray-700 h-14 text-center">Priority</TableHead>
            <TableHead className="text-right font-bold text-gray-700 h-14 px-6">Created</TableHead>
            <TableHead className="text-right font-bold text-gray-700 h-14 px-6">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {tickets.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="h-48 text-center text-gray-500 font-medium">
                No support tickets found.
              </TableCell>
            </TableRow>
          ) : (
            tickets.map((ticket, index) => (
              <TableRow
                key={ticket.id}
                className="border-gray-50 hover:bg-blue-50/20 transition-colors"
              >
                {/* SL */}
                <TableCell className="py-3 pl-6 font-medium text-gray-500">
                  {String(totalCount - ((page - 1) * limit + index)).padStart(2, '0')}
                </TableCell>

                {/* Subject + Customer */}
                <TableCell className="py-3 text-gray-700">
                  <div className="flex items-center gap-2">
                    {/* Icon */}
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-blue-50 text-blue-600 border border-blue-100">
                      <MessageSquare className="h-4 w-4" />
                    </span>

                    <div className="flex flex-col">
                      <span className="font-medium">{ticket.subject}</span>
                      <span className="text-xs text-gray-500">{ticket.user?.name}</span>
                    </div>
                  </div>
                </TableCell>

                {/* Status */}
                <TableCell className="py-3 text-center">
                  <Badge className="bg-blue-50 text-blue-700 font-bold px-3 py-1 rounded-lg">
                    {ticket.status}
                  </Badge>
                </TableCell>

                {/* Priority */}
                <TableCell className="py-3 text-center">
                  <Badge
                    className={`font-bold px-3 py-1 rounded-lg ${
                      ticket.priority === 'HIGH'
                        ? 'bg-red-50 text-red-700'
                        : ticket.priority === 'MEDIUM'
                          ? 'bg-yellow-50 text-yellow-700'
                          : 'bg-green-50 text-green-700'
                    }`}
                  >
                    {ticket.priority}
                  </Badge>
                </TableCell>

                {/* Created */}
                <TableCell className="py-3 text-right text-gray-600">{ticket.createdAt}</TableCell>

                {/* Actions */}
                <TableCell className="py-3 text-right px-6">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="w-5 h-5" />
                      </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleView(ticket.id)}>
                        View Details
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
