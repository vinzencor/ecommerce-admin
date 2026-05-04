import OfferForm from '../components/OfferForm/OfferForm'
import { type OfferFormValues } from '../schemas/offer.schema'
import { useOfferActions } from '../hooks/useOffer'

export default function AddOfferPage() {
  const { createOffer, isPending } = useOfferActions()

  const handleSubmit = (data: OfferFormValues) => {
    createOffer.mutate(data)
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <OfferForm onSubmit={handleSubmit} isLoading={isPending} />
    </div>
  )
}
