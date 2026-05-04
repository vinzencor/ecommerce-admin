import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { brandApi } from '../api/brand.api'
import { brandSchema } from '../schemas/brand.schema'
import type { BrandFormValues } from '../schemas/brand.schema'
import { AddBrandHeader } from '../components/AddBrandPage/AddBrandHeader'
import { BrandDetailsSection } from '../components/AddBrandPage/BrandDetailsSection'
import { BrandAssetSection } from '../components/AddBrandPage/BrandAssetSection'
import { StatusSection } from '../components/AddBrandPage/StatusSection'
import { Button } from '@/components/ui/button'

export default function AddBrandPage() {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [formData, setFormData] = useState<BrandFormValues>({
    brandName: '',
    categoryId: '',
    image: '',
    isActive: true,
  })

  const handleUpdateField = (data: Partial<BrandFormValues>) => {
    setFormData((prev) => ({ ...prev, ...data }))
  }

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault()
    setIsSubmitting(true)

    try {
      // Validate with Zod
      const validatedData = brandSchema.parse(formData)

      await brandApi.createBrand(validatedData)

      toast.success('Brand added successfully!', {
        description: `${formData.brandName} is now available in your store.`,
      })
      navigate('/admin/brands')
    } catch (err) {
      if (err instanceof Error) {
        toast.error(err.message)
      } else {
        toast.error('Please fill in all required fields and upload an image.')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12 animate-in slide-in-from-bottom duration-500">
      <AddBrandHeader />

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <BrandDetailsSection formData={formData} onChange={handleUpdateField} />
        </div>

        <div className="space-y-6">
          <BrandAssetSection
            image={formData.image}
            onImageChange={(image) => handleUpdateField({ image: image || '' })}
          />

          <StatusSection
            isActive={formData.isActive}
            onIsActiveChange={(isActive) => handleUpdateField({ isActive })}
          />

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-12 bg-gray-900 hover:bg-black text-white font-bold rounded-xl shadow-lg transition-all"
          >
            {isSubmitting ? 'Adding Brand...' : 'Save Brand'}
          </Button>
        </div>
      </form>
    </div>
  )
}
