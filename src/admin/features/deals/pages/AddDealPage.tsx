import { useNavigate } from 'react-router-dom'
import { useDealActions } from '../hooks/useDeals'
import DealForm from '../components/DealForm/DealForm'
import { type DealFormValues } from '../schemas/deal.schema'

export default function AddDealPage() {
  const navigate = useNavigate()
  const { createDeal } = useDealActions()

  const handleSubmit = (formData: DealFormValues) => {
    createDeal.mutate(formData, {
      onSuccess: () => navigate('/admin/deals'),
    })
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <DealForm
        onSubmit={handleSubmit}
        onCancel={() => navigate('/admin/deals')}
        isSubmitting={createDeal.isPending}
      />
    </div>
  )
}
