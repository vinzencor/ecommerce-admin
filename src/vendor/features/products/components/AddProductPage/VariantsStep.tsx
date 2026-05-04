import {
  Trash2,
  Plus,
  Box,
  Image as ImageIcon,
  CheckCircle2,
  ChevronDown,
  X,
  Video,
} from 'lucide-react'
import {
  useFieldArray,
  useWatch,
  type Control,
  type FieldErrors,
  type UseFormRegister,
  Controller,
} from 'react-hook-form'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Card } from '@/components/ui/card'
import type { ProductFormValues } from '../../schemas/product.schema'

import ImageUpload from '@/vendor/components/shared/ImageUpload'
import VideoUpload from '@/vendor/components/shared/VideoUpload'
import type { UseFormSetValue } from 'react-hook-form'
import { useState, useRef, useEffect } from 'react'

import { useQuery } from '@tanstack/react-query'
import { getVariantsByCategory } from '@/vendor/features/variants/api/variant.api'
import type { Variant } from '@/vendor/features/variants/api/variant.api'

interface VariantsStepProps {
  register: UseFormRegister<ProductFormValues>
  errors: FieldErrors<ProductFormValues>
  control: Control<ProductFormValues>
  setValue: UseFormSetValue<ProductFormValues>
  categoryId: string
}

// Simple Creatable Select Component
function CreatableSelect({
  value,
  onChange,
  options,
  placeholder,
}: {
  value: string
  onChange: (val: string) => void
  options: { id: string; value: string; colorCode?: string | null }[]
  placeholder: string
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState(value)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setSearchTerm(value)
  }, [value])

  const filteredOptions = options.filter((opt) =>
    opt.value.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleSelect = (val: string) => {
    onChange(val)
    setSearchTerm(val)
    setIsOpen(false)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setSearchTerm(val)
    onChange(val) // Allow typing new values
    setIsOpen(true)
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleSelect(searchTerm)
    }
    if (e.key === 'Escape') {
      setIsOpen(false)
    }
  }

  return (
    <div className="relative" ref={containerRef}>
      <div className="relative">
        <Input
          value={searchTerm}
          onChange={handleInputChange}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="h-11 rounded-xl border-gray-100 bg-gray-50/50 pr-10"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
          <ChevronDown size={16} />
        </div>
      </div>

      {isOpen && (filteredOptions.length > 0 || searchTerm.length > 0) && (
        <Card className="absolute z-50 w-full mt-2 p-2 shadow-xl border-gray-100 rounded-2xl max-h-60 overflow-y-auto">
          {filteredOptions.length > 0 ? (
            <div className="space-y-1">
              {filteredOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelect(opt.value)}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 text-sm font-medium flex items-center justify-between group"
                >
                  <span className="text-gray-700">{opt.value}</span>
                  {opt.colorCode && (
                    <div
                      className="w-4 h-4 rounded-full border border-gray-200"
                      style={{ backgroundColor: opt.colorCode }}
                    />
                  )}
                </button>
              ))}
            </div>
          ) : (
            <div className="p-3 text-sm text-gray-500 italic">
              Press enter to use "{searchTerm}"
            </div>
          )}
        </Card>
      )}
    </div>
  )
}

function VariantRow({
  variantIndex,
  control,
  register,
  setValue,
  removeVariant,
  availableVariants,
  variants,
}: {
  variantIndex: number
  control: Control<ProductFormValues>
  register: UseFormRegister<ProductFormValues>
  setValue: UseFormSetValue<ProductFormValues>
  removeVariant: (index: number) => void
  availableVariants: Variant[]
  variants: ProductFormValues['variants']
}) {
  const {
    fields: selections,
    append: appendSelection,
    remove: removeSelection,
  } = useFieldArray({
    control,
    name: `variants.${variantIndex}.selections`,
  })

  return (
    <Card className="overflow-hidden border-gray-100 shadow-sm rounded-3xl">
      <div className="bg-gray-50/50 px-6 py-4 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-xs font-black text-gray-400">
            #{variantIndex + 1}
          </div>
          <h4 className="font-bold text-gray-900">Variant Details</h4>
          {variants?.[variantIndex]?.isPrimary && (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-50 text-[10px] font-bold text-green-600 uppercase border border-green-100">
              <CheckCircle2 size={10} />
              Primary
            </span>
          )}
        </div>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => removeVariant(variantIndex)}
          className="text-red-500 hover:bg-red-50 hover:text-red-600 rounded-xl font-bold"
        >
          <Trash2 size={18} className="mr-1" />
          Remove
        </Button>
      </div>

      <div className="p-8 space-y-8">
        {/* Attribute Selections */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
              Variant Attributes
            </Label>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                appendSelection({ variantNameId: availableVariants[0]?.id || '', value: '' })
              }
              className="h-8 rounded-lg border-gray-200 text-xs font-bold"
              disabled={availableVariants.length === 0}
            >
              <Plus size={14} className="mr-1" />
              Add Attribute
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {selections.map((sField, sIdx) => {
              const selectedVariantId = variants?.[variantIndex]?.selections?.[sIdx]?.variantNameId
              const currentAttr = availableVariants.find((v) => v.id === selectedVariantId)

              return (
                <div
                  key={sField.id}
                  className="relative p-4 rounded-2xl bg-gray-50/30 border border-gray-100 space-y-3"
                >
                  <button
                    type="button"
                    onClick={() => removeSelection(sIdx)}
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <X size={12} />
                  </button>

                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                      Attribute Type
                    </Label>
                    <Controller
                      name={`variants.${variantIndex}.selections.${sIdx}.variantNameId`}
                      control={control}
                      render={({ field }) => (
                        <select
                          value={field.value}
                          onChange={field.onChange}
                          className="w-full h-11 px-3 rounded-xl border border-gray-100 bg-white text-sm focus:ring-2 focus:ring-gray-200 outline-none appearance-none"
                        >
                          {availableVariants.map((v) => (
                            <option key={v.id} value={v.id}>
                              {v.displayLabel}
                            </option>
                          ))}
                        </select>
                      )}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                      Value
                    </Label>
                    <Controller
                      name={`variants.${variantIndex}.selections.${sIdx}.value`}
                      control={control}
                      render={({ field }) => (
                        <CreatableSelect
                          value={field.value || ''}
                          onChange={field.onChange}
                          options={currentAttr?.values || []}
                          placeholder={`Enter ${currentAttr?.name || 'value'}...`}
                        />
                      )}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Inventory & Pricing */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
              SKU
            </Label>
            <Input
              {...register(`variants.${variantIndex}.sku`)}
              placeholder="e.g. DRS-BLU-L"
              className="h-11 rounded-xl border-gray-100 bg-gray-50/50"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
              Price
            </Label>
            <Input
              type="number"
              {...register(`variants.${variantIndex}.price`, { valueAsNumber: true })}
              placeholder="0.00"
              className="h-11 rounded-xl border-gray-100 bg-gray-50/50"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
              Cost Price
            </Label>
            <Input
              type="number"
              {...register(`variants.${variantIndex}.costPrice`, { valueAsNumber: true })}
              placeholder="0.00"
              className="h-11 rounded-xl border-gray-100 bg-gray-50/50"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
              Stock
            </Label>
            <Input
              type="number"
              {...register(`variants.${variantIndex}.stock`, { valueAsNumber: true })}
              placeholder="0"
              className="h-11 rounded-xl border-gray-100 bg-gray-50/50"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
              Discount (%)
            </Label>
            <Input
              type="number"
              {...register(`variants.${variantIndex}.discount`, { valueAsNumber: true })}
              placeholder="0"
              className="h-11 rounded-xl border-gray-100 bg-gray-50/50"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
              Manufacture Date
            </Label>
            <Input
              type="date"
              {...register(`variants.${variantIndex}.manufactureDate`)}
              className="h-11 rounded-xl border-gray-100 bg-gray-50/50"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
              Expiry Date
            </Label>
            <Input
              type="date"
              {...register(`variants.${variantIndex}.expiryDate`)}
              className="h-11 rounded-xl border-gray-100 bg-gray-50/50"
            />
          </div>
          <div className="flex items-center justify-between p-4 rounded-xl border border-gray-100 bg-gray-50/30">
            <div className="space-y-0.5">
              <Label className="text-xs font-bold text-gray-700">Primary Variant</Label>
              <p className="text-[10px] text-gray-400 font-medium tracking-tight">
                Set as main display variant
              </p>
            </div>
            <Controller
              name={`variants.${variantIndex}.isPrimary`}
              control={control}
              render={({ field }) => (
                <Switch
                  checked={field.value}
                  onCheckedChange={(val: boolean) => {
                    if (val) {
                      variants?.forEach((_, i) => {
                        if (i !== variantIndex) setValue(`variants.${i}.isPrimary`, false)
                      })
                    }
                    field.onChange(val)
                  }}
                />
              )}
            />
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ImageIcon size={16} className="text-gray-400" />
              <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                Variant Gallery
              </Label>
            </div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-gray-50 px-2 py-0.5 rounded-full border border-gray-100">
              {variants?.[variantIndex]?.images?.length || 0} / 6 Images
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <Controller
              name={`variants.${variantIndex}.images`}
              control={control}
              render={({ field }) => {
                const currentImages = field.value || []
                return (
                  <>
                    {currentImages.map((img: File | string, imgIdx: number) => (
                      <ImageUpload
                        key={imgIdx}
                        value={img}
                        onChange={(file) => {
                          const newImages = [...currentImages]
                          if (file) {
                            newImages[imgIdx] = file
                          }
                          field.onChange(newImages)
                        }}
                        onRemove={() => {
                          const newImages = currentImages.filter((_, i) => i !== imgIdx)
                          field.onChange(newImages)
                        }}
                        label={`v${variantIndex}-img${imgIdx}`}
                      />
                    ))}
                    {currentImages.length < 6 && (
                      <button
                        type="button"
                        className="group relative w-full aspect-square md:aspect-auto md:h-48 rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50/30 flex flex-col items-center justify-center hover:bg-white hover:border-gray-900 hover:shadow-xl hover:shadow-gray-100 transition-all duration-500 overflow-hidden"
                        onClick={() => {
                          field.onChange([...currentImages, null])
                        }}
                      >
                        <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-gray-400 group-hover:bg-gray-900 group-hover:text-white group-hover:scale-110 transition-all duration-500 shadow-sm">
                          <Plus className="w-6 h-6" />
                        </div>
                        <div className="mt-3 text-center">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest group-hover:text-gray-900 transition-colors">
                            Add Image
                          </p>
                        </div>

                        {/* Subtle background pattern or glow on hover */}
                        <div className="absolute inset-0 bg-linear-to-tr from-gray-50/0 via-gray-50/0 to-gray-200/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      </button>
                    )}
                  </>
                )
              }}
            />
          </div>
        </div>

        {/* Variant Video */}
        <div className="space-y-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <Video size={16} className="text-gray-400" />
            <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
              Variant Video (Optional)
            </Label>
          </div>
          <div className="max-w-md">
            <Controller
              name={`variants.${variantIndex}.video`}
              control={control}
              render={({ field }) => (
                <VideoUpload
                  value={field.value}
                  onChange={field.onChange}
                  onRemove={() => field.onChange(null)}
                  label={`v${variantIndex}-video`}
                  description="Upload a product video (MP4, WebM)"
                />
              )}
            />
          </div>
        </div>
      </div>
    </Card>
  )
}

export default function VariantsStep({
  register,
  control,
  setValue,
  categoryId,
}: VariantsStepProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'variants',
  })

  const { data: variantsData, isLoading } = useQuery({
    queryKey: ['vendor-variants', 'category', categoryId],
    queryFn: () => getVariantsByCategory(categoryId),
    enabled: !!categoryId,
  })
  const availableVariants = variantsData?.data || []

  const variants = useWatch({
    control,
    name: 'variants',
  })

  const handleAddVariant = () => {
    append({
      sku: '',
      price: 0,
      costPrice: 0,
      discount: 0,
      stock: 0,
      isPrimary: fields.length === 0,
      selections: availableVariants[0]
        ? [{ variantNameId: availableVariants[0].id, value: '' }]
        : [],
      images: [],
      video: null,
      manufactureDate: '',
      expiryDate: '',
    })
  }

  const lastVariant = variants?.[variants.length - 1]
  const isLastVariantComplete =
    !lastVariant ||
    (lastVariant.sku &&
      lastVariant.price > 0 &&
      lastVariant.selections.every(
        (s: { variantNameId: string; value: string }) => s.variantNameId && s.value
      ))

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Product Variants</h3>
          <p className="text-sm text-gray-500">
            Add different versions of your product (size, color, etc.)
          </p>
        </div>
        <Button
          type="button"
          onClick={handleAddVariant}
          disabled={isLoading || !categoryId || !isLastVariantComplete}
          className="h-11 px-6 rounded-xl bg-gray-900 hover:bg-black text-white font-bold transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Plus size={18} />
          Add Variant
        </Button>
      </div>

      {!categoryId && (
        <Card className="p-8 border-dashed border-2 flex flex-col items-center justify-center text-center space-y-3 bg-gray-50/50">
          <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-400">
            <Box size={24} />
          </div>
          <div>
            <p className="font-bold text-gray-900">Category Not Selected</p>
            <p className="text-sm text-gray-500 max-w-xs">
              Please select a category in the General Info step to see available variants.
            </p>
          </div>
        </Card>
      )}

      {categoryId && fields.length === 0 && !isLoading && (
        <Card
          className={`p-8 border-dashed border-2 flex flex-col items-center justify-center text-center space-y-3 bg-gray-50/50 ${!isLastVariantComplete ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:bg-gray-100/50 transition-colors'}`}
          onClick={() => isLastVariantComplete && handleAddVariant()}
        >
          <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-400">
            <Plus size={24} />
          </div>
          <div>
            <p className="font-bold text-gray-900">No Variants Added</p>
            <p className="text-sm text-gray-500">
              Click here or "Add Variant" to start defining product versions.
            </p>
          </div>
        </Card>
      )}

      <div className="space-y-6">
        {fields.map((field, index) => (
          <VariantRow
            key={field.id}
            variantIndex={index}
            control={control}
            register={register}
            setValue={setValue}
            removeVariant={remove}
            availableVariants={availableVariants}
            variants={variants}
          />
        ))}
      </div>
    </div>
  )
}
