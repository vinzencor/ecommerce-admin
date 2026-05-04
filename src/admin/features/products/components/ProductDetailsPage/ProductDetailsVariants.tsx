import { useState, useEffect, useCallback } from 'react'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog'
import {
  CheckCircle2,
  Box,
  Info,
  Tag,
  Calendar,
  Database,
  Video,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react'
import type { Product } from '../../api/product.api'

interface ProductDetailsVariantsProps {
  variants: NonNullable<Product['variants']>
}

export default function ProductDetailsVariants({ variants }: ProductDetailsVariantsProps) {
  const [viewerState, setViewerState] = useState<{
    images: string[]
    index: number
  } | null>(null)

  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)

  const handleNext = useCallback(() => {
    if (!viewerState) return
    setViewerState((prev) =>
      prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
    )
  }, [viewerState])

  const handlePrev = useCallback(() => {
    if (!viewerState) return
    setViewerState((prev) =>
      prev ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length } : null
    )
  }, [viewerState])

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => setTouchEnd(e.targetTouches[0].clientX)

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    const minSwipeDistance = 50
    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > minSwipeDistance
    const isRightSwipe = distance < -minSwipeDistance
    if (isLeftSwipe) handleNext()
    if (isRightSwipe) handlePrev()
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!viewerState) return
      if (e.key === 'ArrowRight') handleNext()
      if (e.key === 'ArrowLeft') handlePrev()
      if (e.key === 'Escape') setViewerState(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [viewerState, handleNext, handlePrev])

  if (!variants || variants.length === 0) {
    return (
      <div className="py-10 text-center">
        <p className="text-gray-400 font-medium italic">No variants available for this product.</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">
          Available Variants
        </h3>
        <Badge
          variant="outline"
          className="rounded-full px-3 py-1 font-bold text-gray-500 border-gray-100"
        >
          {variants.length} {variants.length === 1 ? 'Variant' : 'Variants'}
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {variants.map((variant) => (
          <Card
            key={variant.id}
            className="overflow-hidden border-gray-100 shadow-sm rounded-[32px] hover:shadow-xl hover:shadow-gray-100 transition-all duration-500 group"
          >
            {/* Header info */}
            <div className="bg-gray-50/50 px-8 py-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-gray-400 shadow-sm group-hover:bg-gray-900 group-hover:text-white transition-all duration-500">
                  <Box size={18} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-gray-900">{variant.sku}</span>
                    {variant.isPrimary && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-50 text-[10px] font-bold text-green-600 uppercase border border-green-100">
                        <CheckCircle2 size={10} />
                        Primary
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                    SKU IDENTIFIER
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-lg font-black text-gray-900">
                  ₹{variant.finalPrice?.toLocaleString() ?? '0'}
                </p>
                {variant.discount > 0 && (
                  <p className="text-[10px] font-bold text-red-500 uppercase tracking-tight flex items-center justify-end gap-1">
                    <span className="line-through text-gray-400">
                      ₹{variant.price?.toLocaleString() ?? '0'}
                    </span>
                    <span>{variant.discount}% OFF</span>
                  </p>
                )}
              </div>
            </div>

            <div className="p-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Selection & Images */}
              <div className="lg:col-span-9 space-y-8">
                {/* Attributes Grouped */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-gray-400">
                    <Tag size={14} />
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                      Product Attributes
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    {Object.values(
                      variant.selections.reduce(
                        (acc, sel) => {
                          const name = sel.variantName.name
                          if (!acc[name]) {
                            acc[name] = {
                              label: sel.variantName.displayLabel || name,
                              values: [],
                            }
                          }
                          acc[name].values.push(sel)
                          return acc
                        },
                        {} as Record<string, { label: string; values: typeof variant.selections }>
                      )
                    ).map((group, idx) => (
                      <div
                        key={idx}
                        className="px-6 py-3 rounded-[24px] bg-gray-50 border border-gray-100 flex flex-col gap-1 hover:bg-white hover:border-gray-200 transition-all cursor-default shadow-sm"
                      >
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                          {group.label}
                        </span>
                        <div className="flex flex-wrap gap-2 items-center">
                          {group.values.map((val, vIdx) => (
                            <div key={vIdx} className="flex items-center gap-1.5">
                              {val.variantValue.colorCode && (
                                <div
                                  className="w-3 h-3 rounded-full border border-gray-200 shadow-sm"
                                  style={{ backgroundColor: val.variantValue.colorCode }}
                                />
                              )}
                              <span className="text-sm font-black text-gray-900">
                                {val.variantValue.value}
                                {vIdx < group.values.length - 1 && (
                                  <span className="text-gray-300 ml-1">,</span>
                                )}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Images */}
                {variant.images && variant.images.length > 0 && (
                  <div className="space-y-4 pt-4 border-t border-gray-50">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Info size={14} />
                      <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                        Variant Gallery
                      </span>
                    </div>
                    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                      {variant.images.map((img, imgIdx) => (
                        <div
                          key={img.id}
                          onClick={() =>
                            setViewerState({
                              images: variant.images.map((i) => i.imageUrl),
                              index: imgIdx,
                            })
                          }
                          className="relative flex-none w-28 h-28 rounded-3xl overflow-hidden border-2 border-transparent bg-gray-50 group/img hover:border-gray-900 transition-all duration-300 cursor-zoom-in"
                        >
                          <img
                            src={img.imageUrl}
                            alt="Variant"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-110"
                          />
                          {img.isPrimary && (
                            <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-gray-900 flex items-center justify-center text-white shadow-lg shadow-gray-900/20">
                              <CheckCircle2 size={12} />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Video */}
                {variant.videos && variant.videos.length > 0 && (
                  <div className="space-y-4 pt-4 border-t border-gray-50">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Video size={14} />
                      <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                        Product Video
                      </span>
                    </div>
                    <div className="max-w-md rounded-3xl overflow-hidden border border-gray-100 shadow-sm">
                      <video
                        src={variant.videos[0].videoUrl}
                        controls
                        className="w-full aspect-video object-cover"
                      />
                    </div>
                  </div>
                )}

                {/* Price Details Breakdown */}
                <div className="space-y-4 pt-6 border-t border-gray-50">
                  <div className="flex items-center gap-2 text-gray-400">
                    <Tag size={14} />
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                      Price Details breakdown
                    </span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
                        Base Price
                      </p>
                      <p className="text-sm font-bold text-gray-900">
                        ₹{variant.originalPrice?.toLocaleString() || 0}
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
                        Total Discount
                      </p>
                      <p className="text-sm font-bold text-red-500">
                        -₹{variant.totalDiscountAmount?.toLocaleString() || 0}
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
                        Tax Amount
                      </p>
                      <p className="text-sm font-bold text-gray-900">
                        +₹{variant.taxAmount?.toLocaleString() || 0}
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-gray-900 border border-gray-900 shadow-lg shadow-gray-200">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
                        Final Price
                      </p>
                      <p className="text-sm font-black text-white">
                        ₹{variant.finalPrice?.toLocaleString() || 0}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Inventory details consolidated */}
              <div className="lg:col-span-3 flex flex-col justify-start">
                <div className="bg-gray-900 rounded-[32px] p-8 text-white space-y-8 shadow-2xl shadow-gray-200">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-gray-400">
                        <Database size={14} />
                        <span className="text-[10px] font-black uppercase tracking-widest">
                          Inventory
                        </span>
                      </div>
                      <span
                        className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter ${
                          variant.stock > 0 ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                        }`}
                      >
                        {variant.stock > 0 ? 'In Stock' : 'Out'}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-5xl font-black text-white tracking-tighter">
                        {variant.stock}
                      </span>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        Units Available
                      </span>
                    </div>
                  </div>

                  {variant.manufactureDate && (
                    <div className="space-y-3 pt-6 border-t border-white/10">
                      <div className="flex items-center gap-2 text-gray-400">
                        <Calendar size={14} />
                        <span className="text-[10px] font-black uppercase tracking-widest">
                          Manufacture
                        </span>
                      </div>
                      <p className="text-sm font-bold text-white">
                        {variant.manufactureDate
                          ? new Date(variant.manufactureDate).toLocaleDateString('en-GB', {
                              day: '2-digit',
                              month: 'long',
                              year: 'numeric',
                            })
                          : 'N/A'}
                      </p>
                    </div>
                  )}

                  {variant.expiryDate && (
                    <div className="space-y-3 pt-6 border-t border-white/10">
                      <div className="flex items-center gap-2 text-gray-400">
                        <Calendar size={14} />
                        <span className="text-[10px] font-black uppercase tracking-widest">
                          Expiry
                        </span>
                      </div>
                      <p className="text-sm font-bold text-white">
                        {variant.expiryDate
                          ? new Date(variant.expiryDate).toLocaleDateString('en-GB', {
                              day: '2-digit',
                              month: 'long',
                              year: 'numeric',
                            })
                          : 'N/A'}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={!!viewerState} onOpenChange={() => setViewerState(null)}>
        <DialogContent
          className="max-w-[95vw] h-full p-0 overflow-hidden bg-transparent border-none ring-0 shadow-none flex flex-col items-center justify-center pointer-events-auto"
          showCloseButton={false}
        >
          <DialogHeader className="hidden">
            <DialogTitle>View Image</DialogTitle>
          </DialogHeader>

          {/* Close button - override to be visible on any background */}
          <DialogClose className="absolute top-6 right-6 z-50 p-2 rounded-full bg-gray-900/10 hover:bg-gray-900/20 text-gray-900 transition-all ring-0 outline-none">
            <X size={24} />
          </DialogClose>

          {/* Main Image content */}
          {viewerState && (
            <div className="relative w-full h-full flex flex-col items-center justify-center gap-12 p-4 md:p-12 group">
              <div className="relative w-full max-w-6xl flex items-center justify-center">
                {/* Navigation Buttons - Positioned outside image container */}
                {viewerState.images.length > 1 && (
                  <>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handlePrev()
                      }}
                      className="absolute -left-4 md:-left-20 z-50 p-4 text-gray-900 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 outline-none ring-0 focus:ring-0 focus-visible:ring-0 hover:scale-110 active:scale-95"
                    >
                      <ChevronLeft size={64} strokeWidth={1.5} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleNext()
                      }}
                      className="absolute -right-4 md:-right-20 z-50 p-4 text-gray-900 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 outline-none ring-0 focus:ring-0 focus-visible:ring-0 hover:scale-110 active:scale-95"
                    >
                      <ChevronRight size={64} strokeWidth={1.5} />
                    </button>
                  </>
                )}

                {/* Image Container with Swipe */}
                <div
                  className="relative w-full h-[70vh] flex items-center justify-center overflow-hidden"
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                >
                  <img
                    src={viewerState.images[viewerState.index]}
                    alt={`Preview ${viewerState.index + 1}`}
                    className="max-w-full max-h-full object-contain rounded-2xl transition-all duration-500 animate-in fade-in zoom-in-95 pointer-events-none select-none shadow-[0_0_50px_rgba(0,0,0,0.05)]"
                  />
                </div>
              </div>

              {/* Counter / Dots */}
              {viewerState.images.length > 1 && (
                <div className="flex flex-col items-center gap-4">
                  <div className="flex gap-2">
                    {viewerState.images.map((_, i) => (
                      <div
                        key={i}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          i === viewerState.index
                            ? 'bg-gray-900 scale-125 w-4'
                            : 'bg-gray-200 hover:bg-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">
                    Image {viewerState.index + 1} / {viewerState.images.length}
                  </span>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
