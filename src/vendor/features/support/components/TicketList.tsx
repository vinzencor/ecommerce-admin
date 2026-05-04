import { useNavigate } from 'react-router-dom'
import { MessageSquare, MoreHorizontal } from 'lucide-react'
import type { SupportTicket } from '../api/support.api'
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

interface TicketListProps {
  tickets: SupportTicket[]
  isLoading: boolean
  page: number
  limit: number
  totalCount: number
}

export default function TicketList({
  tickets,
  isLoading,
  page,
  limit,
  totalCount,
}: TicketListProps) {
  const navigate = useNavigate()
  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm animate-pulse">
        <div className="h-14 bg-gray-50 border-b border-gray-100" />
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-16 border-b border-gray-50 last:border-0" />
        ))}
      </div>
    )
  }

  if (tickets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-8 bg-white border border-dashed border-gray-200 rounded-[2.5rem]">
        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 text-gray-300">
          <MessageSquare size={40} />
        </div>
        <h3 className="text-xl font-black text-gray-900 uppercase tracking-tight">
          No support tickets
        </h3>
        <p className="text-gray-400 text-xs font-bold mt-2 text-center max-w-xs uppercase">
          You haven't created any support tickets yet. Click "Create Support" to get help.
        </p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="border-gray-100 hover:bg-transparent">
            <TableHead className="w-16 font-black text-gray-700 h-14 pl-6 text-[10px] uppercase tracking-widest leading-none">
              SL
            </TableHead>
            <TableHead className="font-black text-gray-700 h-14 text-[10px] uppercase tracking-widest leading-none">
              Support
            </TableHead>
            <TableHead className="font-black text-gray-700 h-14 text-center text-[10px] uppercase tracking-widest leading-none">
              Status
            </TableHead>
            <TableHead className="font-black text-gray-700 h-14 text-center text-[10px] uppercase tracking-widest leading-none">
              Priority
            </TableHead>
            <TableHead className="text-right font-black text-gray-700 h-14 px-6 text-[10px] uppercase tracking-widest leading-none">
              Created
            </TableHead>
            <TableHead className="text-right font-black text-gray-700 h-14 px-6 text-[10px] uppercase tracking-widest leading-none"></TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {tickets.map((ticket, index) => (
            <TableRow
              key={ticket.id}
              className="border-gray-50 hover:bg-blue-50/20 transition-colors"
            >
              <TableCell className="py-4 pl-6 font-bold text-gray-400 text-xs">
                {String(totalCount - ((page - 1) * limit + index)).padStart(2, '0')}
              </TableCell>

              <TableCell className="py-4 text-gray-700">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
                    <MessageSquare className="h-5 w-5" />
                  </span>

                  <div className="flex flex-col">
                    <span className="font-black text-gray-900 tracking-tight text-xs uppercase">
                      {ticket.subject}
                    </span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                      {ticket.customer}
                    </span>
                  </div>
                </div>
              </TableCell>

              <TableCell className="py-4 text-center">
                <Badge className="bg-blue-50 text-blue-700 font-black px-4 py-1.5 rounded-lg border-blue-100 shadow-none text-[10px] uppercase tracking-widest">
                  {ticket.status}
                </Badge>
              </TableCell>

              <TableCell className="py-4 text-center">
                <Badge
                  className={`font-black px-4 py-1.5 rounded-lg shadow-none text-[10px] uppercase tracking-widest ${
                    ticket.priority === 'Urgent'
                      ? 'bg-red-100 text-red-800'
                      : ticket.priority === 'High'
                        ? 'bg-red-50 text-red-700'
                        : ticket.priority === 'Medium'
                          ? 'bg-yellow-50 text-yellow-700 font-black'
                          : 'bg-green-50 text-green-700'
                  }`}
                >
                  {ticket.priority}
                </Badge>
              </TableCell>

              <TableCell className="py-4 text-right text-gray-600 font-black text-[10px] uppercase tracking-widest">
                {ticket.createdAt}
              </TableCell>

              <TableCell className="py-4 text-right px-6">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="h-10 w-10 p-0 rounded-xl hover:bg-gray-100 transition-all active:scale-95"
                    >
                      <MoreHorizontal className="w-5 h-5 text-gray-400" />
                    </Button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="end"
                    className="rounded-2xl p-2 shadow-2xl border-gray-100 w-48 animate-in zoom-in-95 duration-200"
                  >
                    <DropdownMenuItem
                      onClick={() => navigate(`/vendor/support/${ticket.id}`)}
                      className="py-3 px-4 rounded-xl cursor-pointer font-black text-[10px] uppercase tracking-widest"
                    >
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem className="py-3 px-4 rounded-xl cursor-pointer font-black text-[10px] uppercase tracking-widest text-emerald-600 focus:text-emerald-700 focus:bg-emerald-50">
                      Mark as Resolved
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
