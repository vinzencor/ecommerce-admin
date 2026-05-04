import { useBannerActions } from '../hooks/useBanner'
import BannerForm from '../components/AddBannerPage/BannerForm'

export default function AddBannerPage() {
  const { createBanner, isPending } = useBannerActions()

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <BannerForm onSubmit={(data) => createBanner.mutate(data)} isLoading={isPending} />
    </div>
  )
}
