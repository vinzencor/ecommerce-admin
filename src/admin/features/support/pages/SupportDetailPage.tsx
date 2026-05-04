import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ChevronLeft, ChevronDown } from 'lucide-react'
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

/* TYPE */
type Ticket = {
  subject: string
  description: string
  status: 'Open' | 'In Progress' | 'Resolved'
  priority: 'Low' | 'Medium' | 'High' | 'Urgent'
  customer: {
    name: string
    email: string
  }
  chat: string[]
}

export default function SupportDetailsPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const ticketId = searchParams.get('id')

  /* INITIAL DATA */
  const initialTicket: Ticket | null = ticketId
    ? {
        subject: 'Payment Issue',
        description: 'Unable to complete checkout',
        status: 'Open',
        priority: 'High',
        customer: {
          name: 'John Doe',
          email: 'john@example.com',
        },
        chat: ['User: Hello', 'Agent: Hi, how can I help you?'],
      }
    : null

  const [ticket, setTicket] = useState<Ticket | null>(initialTicket)
  const [chatMessages, setChatMessages] = useState<string[]>(initialTicket?.chat || [])
  const [chatInput, setChatInput] = useState('')

  /* CHAT SEND */
  const sendChat = () => {
    if (!chatInput.trim()) {
      toast.error('Message cannot be empty')
      return
    }

    setChatMessages((prev) => [...prev, `Admin: ${chatInput}`])
    setChatInput('')
  }

  /* STATUS UPDATE */
  const handleStatusChange = (value: Ticket['status']) => {
    setTicket((prev) => (prev ? { ...prev, status: value } : prev))
    toast.success('Status updated')
  }

  /* PRIORITY UPDATE */
  const handlePriorityChange = (value: Ticket['priority']) => {
    setTicket((prev) => (prev ? { ...prev, priority: value } : prev))
    toast.success('Priority updated')
  }

  if (!ticket) return null

  return (
    <div className="max-w-3xl mx-auto pb-20 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate('/admin/support')}>
          <ChevronLeft className="w-4 h-4" />
        </Button>

        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Support Ticket Details</h1>
          <p className="text-gray-500 mt-1">View and respond to customer query</p>
        </div>
      </div>

      <Card className="p-6 rounded-3xl space-y-6">
        {/* Customer Details */}
        <div className="bg-gray-50 border rounded-xl p-4">
          <h2 className="font-semibold mb-3">Customer Details</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Name</p>
              <p className="font-medium">{ticket.customer.name}</p>
            </div>

            <div>
              <p className="text-gray-500">Email</p>
              <p className="font-medium">{ticket.customer.email}</p>
            </div>

            <div>
              <p className="text-gray-500">Ticket ID</p>
              <p className="font-medium">{ticketId}</p>
            </div>

            {/* Status Dropdown */}
            <div>
              <p className="text-gray-500 mb-1">Status</p>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className="w-full justify-between h-10" variant="outline">
                    {ticket.status}
                    <ChevronDown className="w-4 h-4 opacity-50" />
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent className="w-full">
                  <DropdownMenuItem onClick={() => handleStatusChange('Open')}>
                    Open
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleStatusChange('In Progress')}>
                    In Progress
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleStatusChange('Resolved')}>
                    Resolved
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>

        {/* Ticket Info */}
        <div className="bg-gray-50 border rounded-xl p-4">
          <h2 className="font-semibold mb-3">Ticket Info</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Subject</p>
              <p className="font-medium">{ticket.subject}</p>
            </div>

            {/* Priority Dropdown */}
            <div>
              <p className="text-gray-500 mb-1">Priority</p>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className="w-full justify-between h-10" variant="outline">
                    {ticket.priority}
                    <ChevronDown className="w-4 h-4 opacity-50" />
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent className="w-full">
                  <DropdownMenuItem onClick={() => handlePriorityChange('Low')}>
                    Low
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handlePriorityChange('Medium')}>
                    Medium
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handlePriorityChange('High')}>
                    High
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handlePriorityChange('Urgent')}>
                    Urgent
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div>
              <p className="text-gray-500">Status</p>
              <Badge className="bg-blue-50 text-blue-700">{ticket.status}</Badge>
            </div>

            <div>
              <p className="text-gray-500">Description</p>
              <p className="font-medium break-words">{ticket.description}</p>
            </div>
          </div>
        </div>

        {/* Chat */}
        <div className="space-y-3 pt-4 border-t">
          <h2 className="font-semibold">Conversation</h2>

          <div className="border rounded-xl p-3 min-h-[200px] max-h-72 overflow-auto">
            {chatMessages.length === 0 ? (
              <p className="text-gray-400 text-sm">No messages yet</p>
            ) : (
              chatMessages.map((msg, idx) => (
                <div key={idx} className="text-sm mb-2">
                  {msg}
                </div>
              ))
            )}
          </div>

          <div className="flex gap-2">
            <Input
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Type a reply..."
              className="h-11 flex-1"
            />
            <Button onClick={sendChat} className="h-11">
              Send
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
