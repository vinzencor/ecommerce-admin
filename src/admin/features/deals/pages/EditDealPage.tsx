import { useNavigate, useParams } from 'react-router-dom'
import { useDeals, useDealActions } from '../hooks/useDeals'
import DealForm from '../components/DealForm/DealForm'
import { Loader2, Flame } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { type DealFormValues } from '../schemas/deal.schema'

export default function EditDealPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: dealsData, isLoading } = useDeals()
  const { updateDeal } = useDealActions()

  const deal = dealsData?.data.deals.find((d) => d.id === id)

  const handleSubmit = (formData: DealFormValues) => {
    if (id) {
      updateDeal.mutate(
        { id, data: formData },
        {
          onSuccess: () => navigate('/admin/deals'),
        }
      )
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-gray-200 animate-spin" />
      </div>
    )
  }

  if (!deal) {
    return (
      <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm animate-in fade-in zoom-in duration-500">
        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <Flame size={40} className="text-gray-200" />
        </div>
        <h2 className="text-2xl font-black text-gray-900">Oops! Deal Not Found</h2>
        <p className="text-gray-400 font-medium mt-2 mb-8">
          This deal might have been deleted or never existed.
        </p>
        <Button onClick={() => navigate('/admin/deals')} className="bg-gray-900 rounded-xl px-8">
          Back to Deals List
        </Button>
      </div>
    )
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <DealForm
        initialData={deal}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/admin/deals')}
        isSubmitting={updateDeal.isPending}
        isEditing
      />
    </div>
  )
}
