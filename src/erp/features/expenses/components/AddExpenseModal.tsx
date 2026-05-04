import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Plus, Loader2 } from 'lucide-react'
import { useState } from 'react'
import { useCreateExpense } from '../hooks/useExpenses'
import { toast } from 'sonner'

export default function AddExpenseModal() {
  const [open, setOpen] = useState(false)
  const createMutation = useCreateExpense()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    try {
      await createMutation.mutateAsync({
        category: formData.get('category') as string,
        description: formData.get('description') as string,
        amount: parseFloat(formData.get('amount') as string),
        paymentMethod: formData.get('paymentMethod') as
          | 'CASH'
          | 'BANK_TRANSFER'
          | 'CREDIT_CARD'
          | 'UPI',
      })
      toast.success('Expense recorded successfully')
      setOpen(false)
    } catch {
      toast.error('Failed to record expense')
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="h-11 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-xl shadow-indigo-100 transition-all flex items-center gap-2 font-bold">
          <Plus size={18} strokeWidth={3} />
          Record Expense
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] rounded-3xl border-none shadow-2xl p-8">
        <DialogHeader>
          <DialogTitle className="text-2xl font-black text-slate-900 tracking-tight">
            Record New Expense
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div className="space-y-2">
            <Label className="text-[11px] font-black uppercase tracking-widest text-slate-400">
              Category
            </Label>
            <select
              name="category"
              className="w-full h-12 px-4 rounded-xl border border-slate-100 bg-slate-50 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-100"
              required
            >
              <option value="Rent">Rent</option>
              <option value="Marketing">Marketing</option>
              <option value="Salaries">Salaries</option>
              <option value="Utilities">Utilities</option>
              <option value="Others">Others</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label className="text-[11px] font-black uppercase tracking-widest text-slate-400">
              Amount (₹)
            </Label>
            <Input
              name="amount"
              type="number"
              step="0.01"
              placeholder="0.00"
              className="h-12 rounded-xl border-slate-100 bg-slate-50 font-bold"
              required
            />
          </div>

          <div className="space-y-2">
            <Label className="text-[11px] font-black uppercase tracking-widest text-slate-400">
              Payment Method
            </Label>
            <select
              name="paymentMethod"
              className="w-full h-12 px-4 rounded-xl border border-slate-100 bg-slate-50 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-100"
              required
            >
              <option value="BANK_TRANSFER">Bank Transfer</option>
              <option value="CREDIT_CARD">Credit Card</option>
              <option value="UPI">UPI</option>
              <option value="CASH">Cash</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label className="text-[11px] font-black uppercase tracking-widest text-slate-400">
              Description
            </Label>
            <Input
              name="description"
              placeholder="What was this for?"
              className="h-12 rounded-xl border-slate-100 bg-slate-50 font-bold"
              required
            />
          </div>

          <Button
            type="submit"
            className="w-full h-13 rounded-2xl bg-slate-900 hover:bg-black text-white font-black text-lg transition-all shadow-xl shadow-slate-200"
            disabled={createMutation.isPending}
          >
            {createMutation.isPending ? <Loader2 className="animate-spin" /> : 'Save Transaction'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
