import { useFormContext } from 'react-hook-form'
import { useState, useEffect } from 'react'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Search, Plus, X, Loader2, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useProducts } from '@/admin/features/products/hooks/useProduct'
import type { Product } from '@/admin/features/products/api/product.api'
import type { OfferFormData } from './OfferForm'

export default function OfferProductsSection() {
  const {
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<OfferFormData>()

  const productIds = watch('productIds') || []

  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
    }, 500)
    return () => clearTimeout(timer)
  }, [search])

  const { data, isLoading } = useProducts(1, 10, debouncedSearch)
  const productResults = data?.data?.products || []

  const toggleProduct = (id: string) => {
    const current = [...productIds]
    const index = current.indexOf(id)
    if (index > -1) {
      current.splice(index, 1)
    } else {
      current.push(id)
    }
    setValue('productIds', current, { shouldValidate: true })
  }

  return (
    <Card
      className={`p-8 rounded-[32px] border shadow-[0_20px_50px_rgba(0,0,0,0.04)] bg-white/80 backdrop-blur-xl space-y-8 ${
        errors.productIds ? 'border-red-500 ring-4 ring-red-500/10' : 'border-gray-100'
      }`}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <div className="flex flex-col gap-1">
            <Label className="text-sm font-black text-gray-900 uppercase tracking-widest">
              Eligible Products
            </Label>
            {errors.productIds && (
              <span className="text-red-500 text-[10px] font-bold uppercase">
                {errors.productIds.message}
              </span>
            )}
          </div>
          <Badge variant="secondary" className="bg-gray-100 text-gray-600 font-bold px-3 py-1">
            {productIds.length} Selected
          </Badge>
        </div>

        {/* Search Bar */}
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 transition-colors group-focus-within:text-gray-900" />
          <Input
            placeholder="Search products by name or brand..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-12 h-14 rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-medium"
          />
          {isLoading && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              <Loader2 className="w-4 h-4 animate-spin text-gray-400" />
            </div>
          )}
        </div>

        {/* Search Results */}
        {search.length > 0 && (
          <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">
              Search Results
            </p>
            <div className="grid grid-cols-1 gap-2 max-h-60 overflow-y-auto pr-2 scrollbar-hide">
              {productResults.length === 0 && !isLoading ? (
                <div className="p-8 text-center text-gray-400 font-medium text-sm bg-gray-50/50 rounded-2xl border border-dashed border-gray-200">
                  No products found for "{search}"
                </div>
              ) : (
                productResults.map((product: Product) => {
                  const isSelected = productIds.includes(product.id)
                  return (
                    <div
                      key={product.id}
                      onClick={() => toggleProduct(product.id)}
                      className={`flex items-center justify-between p-3 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-gray-900 border-gray-900 shadow-lg shadow-gray-200'
                          : 'bg-white border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center font-bold overflow-hidden ${isSelected ? 'opacity-20' : ''}`}
                        >
                          {product.productName.charAt(0)}
                        </div>
                        <div className="flex flex-col">
                          <span
                            className={`text-sm font-bold ${isSelected ? 'text-white' : 'text-gray-900'}`}
                          >
                            {product.productName}
                          </span>
                          <span
                            className={`text-[10px] font-medium ${isSelected ? 'text-gray-400' : 'text-gray-500'}`}
                          >
                            {product.category?.name || 'No Category'}
                          </span>
                        </div>
                      </div>
                      {isSelected ? (
                        <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-gray-900">
                          <Check size={14} />
                        </div>
                      ) : (
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 rounded-lg hover:bg-gray-200"
                        >
                          <Plus size={16} />
                        </Button>
                      )}
                    </div>
                  )
                })
              )}
            </div>
          </div>
        )}

        {/* Selected Products Preview */}
        {productIds.length > 0 && (
          <div className="pt-4 border-t border-gray-50 space-y-4">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">
              Currently Selected
            </p>
            <div className="flex flex-wrap gap-2">
              {productIds.map((id) => (
                <div
                  key={id}
                  className="group flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gray-50 border border-gray-100 hover:border-red-100 hover:bg-red-50 transition-all text-xs font-bold text-gray-600 hover:text-red-600 cursor-default"
                >
                  ID: {id.slice(0, 8)}...
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleProduct(id)
                    }}
                    className="p-0.5 rounded-md hover:bg-red-200 transition-colors"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}
