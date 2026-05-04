import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Save, X, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Card } from '@/components/ui/card'
import { useAllTitleCategories } from '@/admin/features/category/hooks/useTitleCategory'
import type { Category } from '@/admin/features/category/api/category.api'

export interface VariantFormData {
  name: string
  displayLabel: string
  inputType: 'SELECT' | 'TEXT' | 'COLOR'
  categoryId: string
  isActive: boolean
}

interface VariantFormProps {
  initialData?: VariantFormData
  isEditing?: boolean
  onSubmit: (data: VariantFormData) => void
  isLoading?: boolean
}

export default function VariantForm({
  initialData,
  isEditing = false,
  onSubmit,
  isLoading = false,
}: VariantFormProps) {
  const navigate = useNavigate()
  const { data: categoriesData, isLoading: isLoadingCats } = useAllTitleCategories()

  // Initialize state from initialData.
  // For editing, the parent should provide a 'key' to force remount when data is ready.
  const [formData, setFormData] = useState<VariantFormData>({
    name: initialData?.name || '',
    displayLabel: initialData?.displayLabel || '',
    inputType: initialData?.inputType || 'SELECT',
    categoryId: initialData?.categoryId || '',
    isActive: initialData?.isActive ?? true,
  })

  // We removed the useEffect that syncs state with initialData to avoid 'set-state-in-effect' lint errors.
  // Instead, the parent (EditVariantPage) uses a 'key' to reset this component when initial data arrives.

  const categories = (categoriesData?.data as Category[]) ?? []

  const handleChange = (field: keyof VariantFormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <div className="max-w-4xl mx-auto pb-20">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-xl bg-white border border-gray-100 shadow-sm transition-all hover:bg-gray-50 active:scale-95"
            onClick={() => navigate('/admin/variants')}
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
              {isEditing ? 'Edit Variant' : 'Create New Variant'}
            </h1>
            <p className="text-gray-500 font-medium">
              {isEditing
                ? 'Update variant details and constraints'
                : 'Define a new attribute for your products'}
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-8 rounded-3xl border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] bg-white/80 backdrop-blur-xl">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-bold text-gray-700 ml-1">
                      Attribute Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="name"
                      placeholder="e.g. Color, Size, Weight"
                      className="h-12 rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-medium"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="displayLabel" className="text-sm font-bold text-gray-700 ml-1">
                      Display Label <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="displayLabel"
                      placeholder="e.g. Select Color, Choose Size"
                      className="h-12 rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-medium"
                      value={formData.displayLabel}
                      onChange={(e) => handleChange('displayLabel', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-sm font-bold text-gray-700 ml-1">
                      Input Type <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={formData.inputType}
                      onValueChange={(val: string) => handleChange('inputType', val)}
                    >
                      <SelectTrigger className="h-12 min-h-12 w-full rounded-xl bg-gray-50/50 border-gray-200 font-medium focus:ring-gray-900/5 transition-colors">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl border-gray-100 shadow-xl">
                        <SelectItem value="SELECT" className="rounded-xl font-medium px-3 py-2.5">
                          Dropdown / Select
                        </SelectItem>
                        <SelectItem value="TEXT" className="rounded-xl font-medium px-3 py-2.5">
                          Text Input
                        </SelectItem>
                        <SelectItem value="COLOR" className="rounded-xl font-medium px-3 py-2.5">
                          Color Picker
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-bold text-gray-700 ml-1">
                      Category <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={formData.categoryId}
                      onValueChange={(val: string) => handleChange('categoryId', val)}
                      disabled={isLoadingCats}
                    >
                      <SelectTrigger className="h-12 min-h-12 w-full rounded-xl bg-gray-50/50 border-gray-200 font-medium focus:ring-gray-900/5 transition-colors">
                        <SelectValue
                          placeholder={isLoadingCats ? 'Loading Categories...' : 'Select Category'}
                        />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl border-gray-100 shadow-xl">
                        {categories.map((cat: Category) => (
                          <SelectItem
                            key={cat.id}
                            value={cat.id}
                            className="rounded-xl font-medium px-3 py-2.5"
                          >
                            {cat.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Settings Section */}
          <div className="space-y-6">
            <Card className="p-8 rounded-3xl border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] bg-white/80 backdrop-blur-xl">
              <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">Settings</h3>

              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50/50 border border-gray-100 transition-all hover:bg-gray-50">
                  <div className="space-y-0.5">
                    <Label className="font-bold text-gray-900 cursor-pointer">Active Status</Label>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tight">
                      Visible in Frontend
                    </p>
                  </div>
                  <Switch
                    checked={formData.isActive}
                    onCheckedChange={(val: boolean) => handleChange('isActive', val)}
                    className="data-[state=checked]:bg-green-500"
                  />
                </div>
              </div>
            </Card>

            <div className="flex flex-col gap-3">
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gray-900 hover:bg-black text-white font-bold rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.15)] h-14 transition-all active:scale-[0.98]"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Saving...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Save className="w-5 h-5" />
                    {isEditing ? 'Update Variant' : 'Create Variant'}
                  </span>
                )}
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="w-full h-14 rounded-2xl font-bold text-gray-500 hover:text-gray-900 hover:bg-gray-100/50 transition-all"
                onClick={() => navigate('/admin/variants')}
              >
                <X className="w-5 h-5 mr-2" />
                Discard Changes
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
