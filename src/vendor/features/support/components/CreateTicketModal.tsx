import { X, Loader2, Send } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ticketSchema, type TicketFormValues } from '../schemas/support.schema'
import { useCreateTicket } from '../hooks/useSupport'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface CreateTicketModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function CreateTicketModal({ isOpen, onClose }: CreateTicketModalProps) {
  const { mutate: createTicket, isPending: isLoading } = useCreateTicket(onClose)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TicketFormValues>({
    resolver: zodResolver(ticketSchema),
    defaultValues: {
      category: 'General',
      priority: 'Medium',
    },
  })

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-xl rounded-[3rem] shadow-2xl p-10 relative animate-in zoom-in-95 slide-in-from-bottom-4 duration-300">
        <button
          onClick={onClose}
          className="absolute right-8 top-8 w-10 h-10 flex items-center justify-center rounded-2xl bg-slate-50 text-slate-400 hover:bg-slate-900 hover:text-white transition-all transform hover:rotate-90"
        >
          <X size={20} />
        </button>

        <div className="mb-8">
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight leading-none mb-2">
            New Support Request
          </h2>
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest leading-none">
            Complete the form to start a dialogue
          </p>
        </div>

        <form
          onSubmit={handleSubmit((data: TicketFormValues) => createTicket(data))}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Category
              </Label>
              <select
                {...register('category')}
                className="w-full h-12 bg-slate-50 border border-slate-100 rounded-2xl px-4 text-xs font-black uppercase tracking-widest outline-none focus:border-indigo-500 transition-all cursor-pointer"
              >
                {['Orders', 'Products', 'Payments', 'Account', 'Technical', 'General'].map(
                  (cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  )
                )}
              </select>
              {errors.category && (
                <p className="text-rose-500 text-[10px] font-bold uppercase tracking-widest ml-1">
                  {errors.category.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Priority
              </Label>
              <select
                {...register('priority')}
                className="w-full h-12 bg-slate-50 border border-slate-100 rounded-2xl px-4 text-xs font-black uppercase tracking-widest outline-none focus:border-indigo-500 transition-all cursor-pointer"
              >
                {['Low', 'Medium', 'High', 'Urgent'].map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
              {errors.priority && (
                <p className="text-rose-500 text-[10px] font-bold uppercase tracking-widest ml-1">
                  {errors.priority.message}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
              Subject
            </Label>
            <Input
              {...register('subject')}
              placeholder="e.g. Cannot update product images"
              className="h-12 border-slate-100 rounded-2xl px-4 text-xs font-bold tracking-tight bg-slate-50 focus:bg-white transition-all shadow-sm shadow-slate-200/10"
            />
            {errors.subject && (
              <p className="text-rose-500 text-[10px] font-bold uppercase tracking-widest ml-1">
                {errors.subject.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
              Description
            </Label>
            <textarea
              {...register('description')}
              rows={4}
              placeholder="Provide as much detail as possible to help us resolve the issue quickly..."
              className="w-full bg-slate-50 border border-slate-100 rounded-3xl p-4 text-xs font-bold tracking-tight outline-none focus:bg-white focus:border-indigo-500 transition-all resize-none shadow-sm shadow-slate-200/10"
            />
            {errors.description && (
              <p className="text-rose-500 text-[10px] font-bold uppercase tracking-widest ml-1">
                {errors.description.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-14 bg-slate-900 hover:bg-black text-white rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-2xl shadow-slate-900/20 active:scale-[0.98] transition-all flex items-center justify-center gap-3 mt-4"
          >
            {isLoading ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <>
                <Send size={18} />
                Submit Ticket
              </>
            )}
          </Button>
        </form>
      </div>
    </div>
  )
}
