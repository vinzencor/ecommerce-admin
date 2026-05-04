import { Star, Info } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import type { BrandFormValues } from '../../schemas/brand.schema'
import { useCategories } from '../../hooks/useCategories'
import type { Category } from '../../api/brand.api'

interface BrandDetailsSectionProps {
  formData: BrandFormValues
  onChange: (data: Partial<BrandFormValues>) => void
}

export function BrandDetailsSection({ formData, onChange }: BrandDetailsSectionProps) {
  const { categories, loading } = useCategories() // hook

  return (
    <Card className="border-gray-100 shadow-sm rounded-2xl overflow-hidden ring-1 ring-gray-900/5 text-black ">
      <CardHeader className="bg-gray-50/50 border-b border-gray-100">
        <CardTitle className="text-sm font-bold uppercase tracking-widest text-gray-500 flex items-center gap-2">
          <Star size={16} />
          Brand Details
        </CardTitle>
      </CardHeader>

      <CardContent className="p-8 space-y-6">
        {/* Brand Name */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider ml-1">
            Brand Name
          </label>
          <Input
            placeholder="e.g. Nike, Apple, Samsung"
            className="h-12 rounded-xl border-gray-200 focus:ring-4 focus:ring-gray-900/5 bg-white"
            value={formData.brandName}
            onChange={(e) => onChange({ brandName: e.target.value })}
            required
          />
        </div>

        {/* Category Dropdown (API) */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider ml-1">
            Parent Category
          </label>

          <select
            className="w-full h-12 px-4 rounded-xl border border-gray-200 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-gray-900/5 bg-white"
            value={formData.categoryId}
            onChange={(e) => onChange({ categoryId: e.target.value })}
          >
            <option value="">Select Category</option>

            {loading ? (
              <option disabled>Loading categories...</option>
            ) : (
              categories.map((category: Category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))
            )}
          </select>
        </div>

        <div className="p-4 bg-blue-50/50 rounded-xl flex gap-3 text-blue-700 border border-blue-100/50">
          <Info size={18} className="shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed font-medium">
            Selecting the correct category helps in better product organization and search results
            for your customers.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
