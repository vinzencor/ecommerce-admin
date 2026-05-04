export interface SupportTicket {
  id: string
  subject: string
  customer: string
  email?: string
  description?: string
  status: 'Open' | 'In Progress' | 'Resolved'
  priority: 'Low' | 'Medium' | 'High' | 'Urgent'
  createdAt: string
  chat?: { sender: 'Vendor' | 'Admin' | 'System'; message: string; time: string }[]
}

export const getVendorTickets = async (): Promise<{ data: SupportTicket[] }> => {
  // Mock data aligned with Admin SupportList
  return {
    data: [
      {
        id: '1',
        subject: 'Payment delayed for last week sales',
        customer: 'Kaja Codeedex',
        email: 'kajacodeedex@gmail.com',
        description:
          'My payment for the sales between March 18-24 is still pending. It usually arrives by Wednesday.',
        status: 'In Progress',
        priority: 'High',
        createdAt: '2024-03-25 10:00',
        chat: [
          { sender: 'Vendor', message: 'Hello, my payment is delayed.', time: '2024-03-25 10:00' },
          {
            sender: 'Admin',
            message: 'We are looking into it. Please wait.',
            time: '2024-03-26 09:00',
          },
        ],
      },
      {
        id: '2',
        subject: 'Issues with product image upload',
        customer: 'Kaja Codeedex',
        status: 'Open',
        priority: 'Medium',
        createdAt: '2024-03-20 08:15',
        chat: [],
      },
      {
        id: '3',
        subject: 'Update store information',
        customer: 'Kaja Codeedex',
        status: 'Resolved',
        priority: 'Low',
        createdAt: '2024-03-15 16:45',
        chat: [
          { sender: 'Vendor', message: 'I need to update my logo.', time: '2024-03-15 16:45' },
          { sender: 'Admin', message: 'Done, please check.', time: '2024-03-16 10:00' },
        ],
      },
    ],
  }
}

export const getVendorTicketById = async (id: string): Promise<{ data: SupportTicket }> => {
  const tickets = await getVendorTickets()
  const ticket = tickets.data.find((t) => t.id === id)
  if (!ticket) throw new Error('Ticket not found')
  return { data: ticket }
}

export interface CreateTicketData {
  subject: string
  description?: string
  priority: SupportTicket['priority']
  email?: string
}

export const createSupportTicket = async (
  data: CreateTicketData
): Promise<{ success: boolean; data: SupportTicket }> => {
  const newTicket: SupportTicket = {
    id: `${Math.floor(100 + Math.random() * 900)}`,
    ...data,
    customer: 'Kaja Codeedex',
    status: 'Open',
    createdAt:
      new Date().toISOString().split('T')[0] +
      ' ' +
      new Date().toTimeString().split(' ')[0].slice(0, 5),
    chat: [],
  }
  return { success: true, data: newTicket }
}
