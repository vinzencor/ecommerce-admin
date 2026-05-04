import { useEffect, useState } from 'react'
import { ChevronLeft, Save, X, Loader2, Flame, Search, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useForm, Controller, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { dealSchema, type DealFormValues } from '../../schemas/deal.schema'
import { useProducts } from '../../../products/hooks/useProduct'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { type Deal, type Product } from '../../api/deal.api'

interface DealFormProps {
  initialData?: Deal
  onSubmit: (data: DealFormValues) => void
  onCancel: () => void
  isSubmitting?: boolean
  isEditing?: boolean
}

export default function DealForm({
  initialData,
  onSubmit,
  onCancel,
  isSubmitting = false,
  isEditing = false,
}: DealFormProps) {
  const [productSearch, setProductSearch] = useState(initialData?.product?.productName || '')
  const [prevId, setPrevId] = useState(initialData?.id)
  const [debouncedSearch, setDebouncedSearch] = useState(initialData?.product?.productName || '')

  // Sync search when initialData changes (without useEffect to avoid cascading renders)
  if (initialData?.id !== prevId) {
    setPrevId(initialData?.id)
    setProductSearch(initialData?.product?.productName || '')
    setDebouncedSearch(initialData?.product?.productName || '')
  }

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(productSearch)
    }, 500)
    return () => clearTimeout(timer)
  }, [productSearch])

  const { data: productsData } = useProducts(1, 10, debouncedSearch)

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<DealFormValues>({
    resolver: zodResolver(dealSchema),
    defaultValues: {
      discountType: 'PERCENTAGE',
      discountValue: 0,
      isActive: true,
      startTime: '09:00',
      endTime: '21:00',
    },
  })

  useEffect(() => {
    if (initialData) {
      reset({
        productId: initialData.productId || '',
        date: initialData.date ? new Date(initialData.date).toISOString().split('T')[0] : '',
        startTime: initialData.startTime?.includes('T')
          ? initialData.startTime.split('T')[1].substring(0, 5)
          : initialData.startTime || '09:00',
        endTime: initialData.endTime?.includes('T')
          ? initialData.endTime.split('T')[1].substring(0, 5)
          : initialData.endTime || '21:00',
        discountValue: initialData.discountValue || 0,
        discountType: initialData.discountType || 'PERCENTAGE',
        isActive: initialData.isActive ?? true,
      })
    } else {
      reset({
        productId: '',
        date: '',
        startTime: '09:00',
        endTime: '21:00',
        discountValue: 0,
        discountType: 'PERCENTAGE',
        isActive: true,
      })
    }
  }, [initialData, reset])

  const selectedProductId = useWatch({ control, name: 'productId' })
  // Try to find in the loaded products, or fall back to the product already attached to initialData
  const selectedProduct =
    productsData?.data?.products?.find((p: Product) => p.id === selectedProductId) ||
    initialData?.product

  const [isProductListOpen, setIsProductListOpen] = useState(false)

  const availableProducts = productsData?.data?.products || []
  const currentProduct = initialData?.product

  // Combine current selection into list if it's not present
  const allProducts = [...availableProducts]
  if (currentProduct && !allProducts.find((p: Product) => p.id === currentProduct.id)) {
    allProducts.unshift(currentProduct)
  }

  // Items from server-side search
  const displayProducts = availableProducts

  const handleFormSubmit = (data: DealFormValues) => {
    // Transform data to match backend requirements: YYYY-MM-DDTHH:mm:00Z
    const formattedData = {
      ...data,
      startTime: `${data.date}T${data.startTime}:00Z`,
      endTime: `${data.date}T${data.endTime}:00Z`,
    }
    onSubmit(formattedData)
  }

  return (
    <div className="max-w-4xl mx-auto pb-20 mt-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-xl bg-white border border-gray-100 shadow-sm transition-all hover:bg-gray-50 active:scale-95"
            onClick={onCancel}
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
              {isEditing ? 'Edit Daily Deal' : 'Schedule New Deal'}
            </h1>
            <p className="text-gray-500 font-medium">
              {isEditing ? 'Update promotion details' : 'Set up a new Deal of the Day'}
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] space-y-6 animate-in fade-in slide-in-from-left-4 duration-700">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500">
                  <Flame size={20} />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Deal Information</h3>
              </div>

              <div className="space-y-2 relative">
                <Label className="text-sm font-bold text-gray-700 ml-1">
                  Select Product <span className="text-red-500">*</span>
                </Label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500 transition-colors">
                    <Search size={18} />
                  </div>
                  <Input
                    placeholder="Search and select a product..."
                    value={productSearch}
                    onChange={(e) => {
                      setProductSearch(e.target.value)
                      setIsProductListOpen(true)
                    }}
                    onFocus={() => setIsProductListOpen(true)}
                    className={`h-12 pl-11 rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white focus:ring-4 focus:ring-orange-500/10 transition-all font-medium ${errors.productId ? 'border-red-500' : ''}`}
                  />
                  {productSearch && (
                    <button
                      type="button"
                      onClick={() => {
                        setProductSearch('')
                        setValue('productId', '')
                        setIsProductListOpen(true)
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                <Controller
                  name="productId"
                  control={control}
                  render={({ field }) => (
                    <>
                      {isProductListOpen && (
                        <>
                          <div
                            className="fixed inset-0 z-10"
                            onClick={() => setIsProductListOpen(false)}
                          />
                          <div className="absolute left-0 right-0 top-[calc(100%+8px)] bg-white border border-gray-100 rounded-2xl shadow-2xl z-20 max-h-72 overflow-y-auto animate-in fade-in zoom-in-95 duration-200 scrollbar-hide">
                            {displayProducts.length === 0 ? (
                              <div className="p-8 text-center text-xs text-gray-400 font-medium italic">
                                No products found matching "{productSearch}"
                              </div>
                            ) : (
                              <div className="p-2 space-y-1">
                                {displayProducts.map((product: Product) => {
                                  const isSelected = field.value === product.id
                                  return (
                                    <div
                                      key={product.id}
                                      onClick={() => {
                                        field.onChange(product.id)
                                        setProductSearch(product.productName)
                                        setIsProductListOpen(false)
                                      }}
                                      className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${
                                        isSelected
                                          ? 'bg-orange-50 text-orange-600 font-bold border border-orange-100'
                                          : 'hover:bg-gray-50 text-gray-700 font-medium border border-transparent'
                                      }`}
                                    >
                                      <div className="flex flex-col">
                                        <span>{product.productName}</span>
                                        <span className="text-[10px] text-gray-400">
                                          ID: {product.id.slice(0, 8)}...
                                        </span>
                                      </div>
                                      {isSelected && <Check size={14} />}
                                    </div>
                                  )
                                })}
                              </div>
                            )}
                          </div>
                        </>
                      )}
                    </>
                  )}
                />
                <input type="hidden" {...register('productId')} />
                {errors.productId && (
                  <p className="text-red-500 text-xs font-bold ml-1">{errors.productId.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-sm font-bold text-gray-700 ml-1">
                    Discount Type <span className="text-red-500">*</span>
                  </Label>
                  <Controller
                    name="discountType"
                    control={control}
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} value={field.value}>
                        <SelectTrigger className="h-12 min-h-12 w-full rounded-xl bg-gray-50/50 border-gray-200 font-medium focus:ring-gray-900/5 transition-colors">
                          <SelectValue placeholder="Percentage (%)" />
                        </SelectTrigger>
                        <SelectContent className="rounded-2xl border-gray-100 shadow-xl">
                          <SelectItem
                            value="PERCENTAGE"
                            className="rounded-xl font-medium px-3 py-2.5"
                          >
                            Percentage (%)
                          </SelectItem>
                          <SelectItem value="FLAT" className="rounded-xl font-medium px-3 py-2.5">
                            Flat Amount (₹)
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-bold text-gray-700 ml-1">
                    Discount Value <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    type="number"
                    {...register('discountValue', { valueAsNumber: true })}
                    className={`h-12 rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-medium ${errors.discountValue ? 'border-red-500' : ''}`}
                    placeholder="25"
                  />
                  {errors.discountValue && (
                    <p className="text-red-500 text-xs font-bold ml-1">
                      {errors.discountValue.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-bold text-gray-700 ml-1">
                  Deal Date <span className="text-red-500">*</span>
                </Label>
                <Input
                  type="date"
                  {...register('date')}
                  className={`h-12 rounded-xl bg-gray-50/50 border-gray-200 font-medium focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all ${errors.date ? 'border-red-500' : ''}`}
                />
                {errors.date && (
                  <p className="text-red-500 text-xs font-bold ml-1">{errors.date.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="space-y-2">
                  <Label className="text-sm font-bold text-gray-700 ml-1">
                    Start Time <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    type="time"
                    {...register('startTime')}
                    className={`h-12 rounded-xl bg-gray-50/50 border-gray-200 font-medium focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all ${errors.startTime ? 'border-red-500' : ''}`}
                  />
                  {errors.startTime && (
                    <p className="text-red-500 text-xs font-bold ml-1">
                      {errors.startTime.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-bold text-gray-700 ml-1">
                    End Time <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    type="time"
                    {...register('endTime')}
                    className={`h-12 rounded-xl bg-gray-50/50 border-gray-200 font-medium focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all ${errors.endTime ? 'border-red-500' : ''}`}
                  />
                  {errors.endTime && (
                    <p className="text-red-500 text-xs font-bold ml-1">{errors.endTime.message}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar / Summary */}
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-700">
            <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] space-y-6">
              <h3 className="text-lg font-bold text-gray-900">Availability</h3>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="space-y-0.5">
                  <Label className="text-sm font-bold text-gray-700">Live Status</Label>
                  <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">
                    Show on Home
                  </p>
                </div>
                <Controller
                  name="isActive"
                  control={control}
                  render={({ field }) => (
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      className="data-[state=checked]:bg-green-500"
                    />
                  )}
                />
              </div>
            </div>

            {selectedProduct && (
              <div className="bg-gray-900 p-8 rounded-[32px] text-white space-y-6 shadow-2xl shadow-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold">Summary</h3>
                  <div className="px-2 py-1 bg-orange-500 rounded-lg text-[10px] font-black uppercase tracking-widest">
                    Preview
                  </div>
                </div>
                <div className="aspect-square bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 p-6">
                  {selectedProduct.variants?.[0]?.images?.[0] ? (
                    <img
                      src={selectedProduct.variants[0].images[0].imageUrl}
                      alt="Product"
                      className="w-full h-full object-contain transform hover:scale-110 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-600">
                      <Flame size={48} />
                    </div>
                  )}
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
                    Live Preview Target
                  </p>
                  <p className="font-bold text-lg truncate leading-tight">
                    {selectedProduct.productName}
                  </p>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-3 pt-2">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gray-900 hover:bg-black text-white font-bold rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.15)] h-14 transition-all active:scale-[0.98]"
              >
                <span className="flex items-center gap-2">
                  {isSubmitting ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Save className="w-5 h-5" />
                  )}
                  {isEditing ? 'Update Deal' : 'Schedule Deal'}
                </span>
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="w-full h-14 rounded-2xl font-bold text-gray-500 hover:text-gray-900 hover:bg-gray-100/50 transition-all font-bold"
                onClick={onCancel}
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
