import BasicInfoSection from './AddCouponPage/BasicInfoSection'
import ValiditySection from './AddCouponPage/ValiditySection'
import RestrictionsSection from './AddCouponPage/RestrictionsSection'

export default function CouponForm() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <BasicInfoSection />

      <div className="space-y-6">
        <ValiditySection />
        <RestrictionsSection />
      </div>
    </div>
  )
}
