import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getVendorTicketById, type SupportTicket } from '../api/support.api'
import {
  ChevronLeft,
  ChevronDown,
  MessageSquare,
  Send,
  Clock,
  User,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export default function SupportDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const {
    data: ticketData,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ['vendor-ticket', id],
    queryFn: () => getVendorTicketById(id!),
    enabled: !!id,
  })

  const ticket = ticketData?.data
  const [chatInput, setChatInput] = useState('')
  const [localChat, setLocalChat] = useState<NonNullable<SupportTicket['chat']>>([])

  const handleSendChat = () => {
    if (!chatInput.trim()) {
      toast.error('Message cannot be empty')
      return
    }

    const newMessage: NonNullable<SupportTicket['chat']>[0] = {
      sender: 'Vendor',
      message: chatInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    setLocalChat((prev) => [...(prev || []), newMessage])
    setChatInput('')
    toast.success('Reply sent')
  }

  const handleStatusChange = (status: SupportTicket['status']) => {
    toast.success(`Status updated to ${status}`)
    refetch()
  }

  const handlePriorityChange = (priority: SupportTicket['priority']) => {
    toast.success(`Priority updated to ${priority}`)
    refetch()
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    )
  }

  if (!ticket) {
    return (
      <div className="flex flex-col items-center justify-center h-96 space-y-4">
        <h2 className="text-2xl font-black text-gray-900 uppercase">Ticket Not Found</h2>
        <Button onClick={() => navigate('/vendor/support')}>Back to list</Button>
      </div>
    )
  }

  const allMessages = [...(ticket.chat || []), ...localChat]

  return (
    <div className="max-w-4xl mx-auto pb-20 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 px-8">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/vendor/support')}
          className="h-12 w-12 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all group"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-all" />
        </Button>

        <div>
          <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
            <MessageSquare size={12} className="text-indigo-500" />
            <span>Ticket Case Investigator</span>
          </div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight leading-none uppercase">
            Support Details
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="col-span-2 p-8 rounded-[2.5rem] border-gray-100 shadow-sm space-y-8">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-black text-gray-900 uppercase tracking-widest leading-none">
                Conversation Thread
              </h2>
              <Badge className="bg-indigo-50 text-indigo-600 border-indigo-100 px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest shadow-none">
                Live Chat
              </Badge>
            </div>

            <div className="border border-gray-50 bg-gray-50/30 rounded-[2rem] p-6 min-h-[300px] max-h-[450px] overflow-y-auto space-y-4 custom-scrollbar">
              {allMessages.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-gray-400 opacity-50 italic">
                  <Clock size={32} className="mb-2" />
                  <p className="text-xs font-bold uppercase tracking-widest">Awaiting response</p>
                </div>
              ) : (
                allMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col ${msg.sender === 'Vendor' ? 'items-end' : 'items-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
                  >
                    <div
                      className={`max-w-[80%] p-4 rounded-2xl shadow-sm border ${
                        msg.sender === 'Vendor'
                          ? 'bg-slate-900 text-white border-slate-900 rounded-tr-none'
                          : 'bg-white text-gray-700 border-gray-100 rounded-tl-none'
                      }`}
                    >
                      <p className="text-xs font-bold tracking-tight leading-relaxed">
                        {msg.message}
                      </p>
                    </div>
                    <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-2 px-1">
                      {msg.sender} • {msg.time}
                    </span>
                  </div>
                ))
              )}
            </div>

            <div className="flex gap-3 pt-2">
              <Input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type your message here..."
                className="h-14 flex-1 rounded-2xl border-gray-100 bg-gray-50 px-6 text-xs font-bold tracking-tight focus:bg-white transition-all shadow-sm shadow-gray-200/10"
                onKeyPress={(e) => e.key === 'Enter' && handleSendChat()}
              />
              <Button
                onClick={handleSendChat}
                className="h-14 w-14 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-xl shadow-indigo-900/10 active:scale-95 transition-all flex items-center justify-center p-0"
              >
                <Send size={20} />
              </Button>
            </div>
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="p-6 rounded-3xl border-gray-100 shadow-sm space-y-6">
            <div className="flex items-center gap-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">
              <ShieldCheck size={14} className="text-emerald-500" />
              <span>Ticket Controls</span>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">
                  Current Status
                </p>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      className="w-full justify-between h-12 rounded-xl border-gray-100 font-bold bg-gray-50 hover:bg-white transition-all"
                      variant="outline"
                    >
                      <div className="flex items-center gap-2 text-xs uppercase tracking-tight">
                        <div
                          className={`w-2 h-2 rounded-full ${ticket.status === 'Open' ? 'bg-emerald-500' : ticket.status === 'In Progress' ? 'bg-amber-500' : 'bg-gray-400'}`}
                        />
                        {ticket.status}
                      </div>
                      <ChevronDown className="w-4 h-4 opacity-50" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56 rounded-2xl p-2 shadow-2xl border-gray-100">
                    {['Open', 'In Progress', 'Resolved'].map((s) => (
                      <DropdownMenuItem
                        key={s}
                        onClick={() => handleStatusChange(s as SupportTicket['status'])}
                        className="py-3 px-4 rounded-xl cursor-pointer font-black text-[10px] uppercase tracking-widest"
                      >
                        {s}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="space-y-2">
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">
                  Criticality Level
                </p>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      className="w-full justify-between h-12 rounded-xl border-gray-100 font-bold bg-gray-50 hover:bg-white transition-all"
                      variant="outline"
                    >
                      <div className="flex items-center gap-2 text-xs uppercase tracking-tight">
                        <AlertCircle
                          size={14}
                          className={
                            ticket.priority === 'Urgent' ? 'text-rose-500' : 'text-gray-400'
                          }
                        />
                        {ticket.priority}
                      </div>
                      <ChevronDown className="w-4 h-4 opacity-50" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56 rounded-2xl p-2 shadow-2xl border-gray-100">
                    {['Low', 'Medium', 'High', 'Urgent'].map((p) => (
                      <DropdownMenuItem
                        key={p}
                        onClick={() => handlePriorityChange(p as SupportTicket['priority'])}
                        className="py-3 px-4 rounded-xl cursor-pointer font-black text-[10px] uppercase tracking-widest"
                      >
                        {p}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </Card>

          <Card className="p-6 rounded-3xl border-gray-100 shadow-sm space-y-6">
            <div className="flex items-center gap-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">
              <User size={14} className="text-gray-400" />
              <span>Issuer Details</span>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">
                  Requester
                </p>
                <p className="text-sm font-black text-gray-900 uppercase tracking-tight leading-none">
                  {ticket.customer}
                </p>
              </div>
              <div>
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1 text-blue-500">
                  Subject
                </p>
                <p className="text-xs font-bold text-gray-600 leading-tight italic">
                  "{ticket.subject}"
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
