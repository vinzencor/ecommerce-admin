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

import { useQuery } from '@tanstack/react-query'
import { getAllCategories, type Category } from '@/vendor/features/category/api/category.api'
import { getBrandsByCategory, type Brand } from '@/vendor/features/brands/api/brand.api'

interface GeneralInfoStepProps {
  register: UseFormRegister<ProductFormValues>
  errors: FieldErrors<ProductFormValues>
  control: Control<ProductFormValues>
}

export default function GeneralInfoStep({ register, errors, control }: GeneralInfoStepProps) {
  const { data: categoriesData, isLoading: isLoadingCategories } = useQuery({
    queryKey: ['vendor-categories', 'SUB'],
    queryFn: () => getAllCategories('SUB'),
  })
  const categories = categoriesData?.data || []

  const selectedCategoryId = useWatch({
    control,
    name: 'categoryId',
  })

  const { data: brandsData, isLoading: isLoadingBrands } = useQuery({
    queryKey: ['vendor-brands', 'category', selectedCategoryId],
    queryFn: () => getBrandsByCategory(selectedCategoryId as string),
    enabled: !!selectedCategoryId,
  })
  const brands = brandsData?.data || []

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
                    categories.map((cat: Category) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        {cat.name}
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
                    brands.map((brand: Brand) => (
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
