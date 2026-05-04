import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import VariantForm, { type VariantFormData } from '../components/VariantForm/VariantForm'
import { useCreateVariant } from '../hooks/useVariant'
import type { AxiosError } from 'axios'

export default function AddVariantPage() {
  const navigate = useNavigate()
  const createVariant = useCreateVariant()

  const handleSubmit = (data: VariantFormData) => {
    createVariant.mutate(data, {
      onSuccess: () => {
        toast.success('Variant created successfully')
        navigate('/admin/variants')
      },
      onError: (error: AxiosError<{ message: string }>) => {
        toast.error(error?.response?.data?.message || 'Failed to create variant')
      },
    })
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <VariantForm onSubmit={handleSubmit} isLoading={createVariant.isPending} />
    </div>
  )
}
