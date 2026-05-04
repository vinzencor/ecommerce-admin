import { Info } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { useFormContext } from 'react-hook-form'
import type { OfferFormData } from './OfferForm'

export default function OfferSummaryCard() {
  const { watch } = useFormContext<OfferFormData>()
  const formData = watch()

  return (
    <Card className="p-6 rounded-3xl border-blue-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] bg-blue-50/50 backdrop-blur-xl">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-blue-600 shadow-sm shrink-0">
          <Info size={20} />
        </div>
        <div>
          <h4 className="font-bold text-blue-900 text-sm">Summary</h4>
          <p className="text-xs text-blue-700 font-medium mt-1 leading-relaxed">
            This offer will apply a{' '}
            {formData.discountType === 'PERCENTAGE'
              ? `${formData.discountValue}%`
              : `$${formData.discountValue}`}{' '}
            discount starting on{' '}
            {formData.startDate
              ? new Date(formData.startDate).toLocaleDateString()
              : 'the set start date'}
            .
          </p>
        </div>
      </div>
    </Card>
  )
}
