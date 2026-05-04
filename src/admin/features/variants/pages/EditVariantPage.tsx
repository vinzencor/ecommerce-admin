import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import VariantForm, { type VariantFormData } from '../components/VariantForm/VariantForm'
import { useVariantById, useUpdateVariant } from '../hooks/useVariant'
import { Loader2 } from 'lucide-react'
import type { AxiosError } from 'axios'

export default function EditVariantPage() {
  const navigate = useNavigate()
  const { id } = useParams()

  const { data, isLoading } = useVariantById(id)
  const updateVariant = useUpdateVariant()

  const handleSubmit = (formData: VariantFormData) => {
    updateVariant.mutate(
      { id: id!, data: formData },
      {
        onSuccess: () => {
          toast.success('Variant updated successfully')
          navigate('/admin/variants')
        },
        onError: (error: AxiosError<{ message: string }>) => {
          toast.error(error?.response?.data?.message || 'Failed to update variant')
        },
      }
    )
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-100">
        <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
      </div>
    )
  }

  if (!data?.data) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 font-medium">Variant not found.</p>
      </div>
    )
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <VariantForm
        key={data.data.id} // Add key to force remount on data load
        initialData={{
          name: data.data.name,
          displayLabel: data.data.displayLabel,
          inputType: data.data.inputType,
          categoryId: data.data.categoryIds?.[0] || data.data.categoryId || '',
          isActive: data.data.isActive,
        }}
        isEditing={true}
        onSubmit={handleSubmit}
        isLoading={updateVariant.isPending}
      />
    </div>
  )
}
