import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { brandApi } from '../api/brand.api'
import { brandSchema } from '../schemas/brand.schema'
import type { BrandFormValues } from '../schemas/brand.schema'
import { AddBrandHeader } from '../components/AddBrandPage/AddBrandHeader'
import { BrandDetailsSection } from '../components/AddBrandPage/BrandDetailsSection'
import { BrandAssetSection } from '../components/AddBrandPage/BrandAssetSection'
import { StatusSection } from '../components/AddBrandPage/StatusSection'
import { BrandFormSkeleton } from '../components/AddBrandPage/BrandFormSkeleton'
import { Button } from '@/components/ui/button'

export default function EditBrandPage() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const [loading, setLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [formData, setFormData] = useState<BrandFormValues>({
    brandName: '',
    categoryId: '',
    image: '',
    isActive: true,
  })

  // Load existing brand data
  useEffect(() => {
    if (!id) return

    const fetchBrand = async () => {
      try {
        const brand = await brandApi.getBrandById(id)
        if (brand) {
          setFormData({
            brandName: brand.brandName,
            categoryId: brand.categoryId,
            image: brand.image,
            isActive: brand.isActive,
          })
        } else {
          toast.error('Brand not found')
          navigate('/admin/brands')
        }
      } catch (error) {
        console.error(error)
        toast.error('Failed to load brand data')
      } finally {
        setLoading(false)
      }
    }

    fetchBrand()
  }, [id, navigate])

  const handleUpdateField = (data: Partial<BrandFormValues>) => {
    setFormData((prev) => ({ ...prev, ...data }))
  }

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!id) return

    setIsSubmitting(true)
    try {
      // Validate with Zod
      const validatedData = brandSchema.parse(formData)

      await brandApi.updateBrand(id, validatedData)

      toast.success('Brand updated successfully!', {
        description: `${formData.brandName} has been updated.`,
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

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 pb-12">
        <AddBrandHeader />
        <BrandFormSkeleton />
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12 animate-in slide-in-from-bottom duration-500">
      <AddBrandHeader title="Edit Brand" subtitle="Update brand details and assets" />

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
            {isSubmitting ? 'Updating Brand...' : 'Save Brand'}
          </Button>
        </div>
      </form>
    </div>
  )
}
