import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useWatch, Controller } from 'react-hook-form'
import type { UseFormRegister, FieldErrors, Control } from 'react-hook-form'
import type { ProductFormValues } from '../../schemas/product.schema'
import { useAllCategories } from '@/admin/features/category/hooks/useSubCategory'
import { useBrandsByCategory } from '@/admin/features/brands/hooks/useBrands'

interface GeneralInfoStepProps {
  register: UseFormRegister<ProductFormValues>
  errors: FieldErrors<ProductFormValues>
  control: Control<ProductFormValues>
}

export default function GeneralInfoStep({ register, errors, control }: GeneralInfoStepProps) {
  // Fetch all categories without level filter as requested by user
  const { data: categoryData, isLoading: isLoadingCategories } = useAllCategories('')
  
  // Robustly extract categories array
  const categories = Array.isArray(categoryData?.data) 
    ? categoryData.data 
    : Array.isArray(categoryData) 
      ? categoryData 
      : []


  // Watch categoryId to fetch brands dynamically
  const selectedCategoryId = useWatch({
    control,
    name: 'categoryId',
  })

  const { brands, loading: isLoadingBrands } = useBrandsByCategory(selectedCategoryId)

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
            Product Name
          </Label>
          <Input
            {...register('productName')}
            placeholder="e.g. Samsung Galaxy S23"
            className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
          />
          {errors.productName && (
            <p className="text-red-500 text-[10px] font-bold uppercase">
              {errors.productName.message}
            </p>
          )}
        </div>
        <div className="space-y-2">
          <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
            Category
          </Label>
          <Controller
            name="categoryId"
            control={control}
            render={({ field }) => (
              <Select
                key={field.value || 'empty'}
                onValueChange={field.onChange}
                value={field.value || ''}
              >
                <SelectTrigger className="h-12 min-h-12 w-full rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all">
                  <SelectValue
                    placeholder={isLoadingCategories ? 'Loading categories...' : 'Select Category'}
                  />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {categories.length > 0 ? (
                    categories.map((cat: any) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        <span className="flex items-center gap-2">
                          <span>{cat.name}</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-500 font-bold uppercase">
                            {cat.level}
                          </span>
                        </span>
                      </SelectItem>
                    ))
                  ) : (

                    <div className="p-4 text-center text-xs text-gray-400 font-medium">
                      {isLoadingCategories ? 'Fetching categories...' : 'No categories found'}
                    </div>
                  )}
                </SelectContent>
              </Select>
            )}
          />
          {errors.categoryId && (
            <p className="text-red-500 text-[10px] font-bold uppercase">
              {errors.categoryId.message}
            </p>
          )}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">Brand</Label>
          <Controller
            name="brandId"
            control={control}
            render={({ field }) => (
              <Select
                key={field.value || 'empty'}
                onValueChange={field.onChange}
                value={field.value || ''}
                disabled={!selectedCategoryId}
              >
                <SelectTrigger className="h-12 min-h-12 w-full rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all">
                  <SelectValue
                    placeholder={
                      !selectedCategoryId
                        ? 'Select Category First'
                        : isLoadingBrands
                          ? 'Loading brands...'
                          : 'Select Brand'
                    }
                  />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {brands.length > 0 ? (
                    brands.map((brand) => (
                      <SelectItem key={brand.id} value={brand.id}>
                        {brand.brandName}
                      </SelectItem>
                    ))
                  ) : (
                    <div className="p-4 text-center text-xs text-gray-400 font-medium">
                      {!selectedCategoryId
                        ? 'Select a category first'
                        : isLoadingBrands
                          ? 'Fetching brands...'
                          : 'No brands found for this category'}
                    </div>
                  )}
                </SelectContent>
              </Select>
            )}
          />
          {errors.brandId && (
            <p className="text-red-500 text-[10px] font-bold uppercase">{errors.brandId.message}</p>
          )}
        </div>
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
          Description
        </Label>
        <Textarea
          {...register('description')}
          placeholder="Tell clients about your product..."
          className="min-h-32 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all resize-none"
        />
        {errors.description && (
          <p className="text-red-500 text-[10px] font-bold uppercase">
            {errors.description.message}
          </p>
        )}
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
          Search Keywords
        </Label>
        <Input
          {...register('keywords')}
          placeholder="e.g. smartphone, samsung, s23, android (comma separated)"
          className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
        />
        <p className="text-[10px] text-gray-400 font-medium uppercase tracking-tight">
          Helps in better search results and SEO
        </p>
      </div>
    </div>
  )
}
