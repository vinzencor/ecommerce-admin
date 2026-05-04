import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { getBannerById } from '../api/banner.api'
import BannerForm from '../components/AddBannerPage/BannerForm'
import { type BannerFormValues } from '../schemas/banner.schema'
import BannerListSkeleton from '../components/BannerManagePage/BannerListSkeleton'

import { useBannerActions } from '../hooks/useBanner'

export default function EditBannerPage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { updateBanner, isPending } = useBannerActions()

  const [data, setData] = useState<BannerFormValues | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return

    const fetchBanner = async () => {
      try {
        setLoading(true)

        const res = await getBannerById(id)
        const banner = res.data

        const formattedData: BannerFormValues = {
          title: banner.title || '',
          startDate: banner.startDate || '',
          endDate: banner.endDate || '',
          productIds:
            banner.productIds?.length > 0
              ? banner.productIds
              : banner.products?.map((p: { id: string }) => p.id) || [],
          isActive: banner.isActive ?? true,
          type: banner.type || '',
          linkType: banner.linkType || 'PRODUCT',
          linkValue: banner.linkValue || '',
          image: banner.image || null,
        }

        setData(formattedData)
      } catch (error) {
        console.error(error)
        toast.error('Failed to load banner')
        navigate('/admin/banners')
      } finally {
        setLoading(false)
      }
    }

    fetchBanner()
  }, [id, navigate])

  const handleSubmit = (formData: BannerFormValues) => {
    if (id) {
      updateBanner.mutate({ id, data: formData })
    }
  }

  // Better loading UI (optional skeleton)
  if (loading) {
    return <BannerListSkeleton />
  }

  if (!data) {
    return <div className="p-10 text-center text-red-500 font-medium">Banner not found</div>
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <BannerForm
        key={id}
        initialData={data}
        isEditing
        onSubmit={handleSubmit}
        isLoading={isPending}
      />
    </div>
  )
}
