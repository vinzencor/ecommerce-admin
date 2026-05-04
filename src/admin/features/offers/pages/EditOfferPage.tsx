import { useParams } from 'react-router-dom'
import OfferForm from '../components/OfferForm/OfferForm'
import { type OfferFormValues } from '../schemas/offer.schema'
import { useOfferDetail, useOfferActions } from '../hooks/useOffer'
import { Loader2 } from 'lucide-react'

export default function EditOfferPage() {
  const { id } = useParams()
  const { data, isLoading } = useOfferDetail(id)
  const { updateOffer, isPending } = useOfferActions()

  const offer = data?.data

  const handleSubmit = (formData: OfferFormValues) => {
    if (id) {
      updateOffer.mutate({ id, data: formData })
    }
  }

  if (isLoading) {
    return (
      <div className="h-96 flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-gray-400" />
      </div>
    )
  }

  if (!offer) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-400">Offer not found</h2>
      </div>
    )
  }

  const initialData: OfferFormValues = {
    title: offer.title,
    description: offer.description,
    discountType: offer.discountType,
    discountValue: offer.discountValue,
    startDate: offer.startDate,
    endDate: offer.endDate,
    productIds: offer.products?.map((p) => p.id) || [],
    isActive: offer.isActive,
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <OfferForm
        key={id}
        initialData={initialData}
        isEditing={true}
        onSubmit={handleSubmit}
        isLoading={isPending}
      />
    </div>
  )
}
