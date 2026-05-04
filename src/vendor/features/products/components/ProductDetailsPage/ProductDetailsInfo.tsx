import { Badge } from '@/components/ui/badge'
import { ShieldCheck, Truck, RotateCcw } from 'lucide-react'

interface ProductDetailsInfoProps {
  name: string
  brandName?: string
  description: string
  highlights: { label: string; value: string }[]
  codAllowed: boolean
  returnAllowed: boolean
  returnDays: number
  taxPercentage: number
  addedByAdmin: boolean
  sku: string
  price: number
  stock: number
}

export default function ProductDetailsInfo({
  name,
  brandName,
  description,
  highlights,
  codAllowed,
  returnAllowed,
  returnDays,
  taxPercentage,
  addedByAdmin,
  sku,
  price,
  stock,
}: ProductDetailsInfoProps) {
  return (
    <div className="space-y-10">
      {/* Product Name & Description */}
      <div className="space-y-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-black text-gray-900 tracking-tight leading-tight">
              {name}
            </h1>
            {brandName && (
              <Badge variant="outline" className="rounded-full border-gray-200 text-gray-500 px-3">
                {brandName}
              </Badge>
            )}
          </div>
          <div className="h-1 w-12 bg-gray-900 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-3">
            <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">
              Description
            </h3>
            <p className="text-gray-600 leading-relaxed font-semibold text-sm">{description}</p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                SKU
              </p>
              <p className="text-sm font-black text-gray-900 font-mono tracking-tight">{sku}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                Price
              </p>
              <p className="text-lg font-black text-gray-900 leading-none">
                ₹{price}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                Current Stock
              </p>
              <p className={`text-sm font-black ${stock <= (5) ? 'text-rose-500' : 'text-green-600'}`}>
                {stock} Units
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Highlights */}
      <div className="space-y-4">
        <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">
          Key Highlights
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.isArray(highlights) &&
            highlights.map((highlight, idx) => (
              <div
                key={idx}
                className="flex flex-col gap-1 p-4 rounded-2xl bg-gray-50 border border-gray-100 group hover:bg-white hover:shadow-md transition-all duration-300"
              >
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-gray-900 transition-colors">
                  {highlight.label}
                </span>
                <span className="text-sm font-bold text-gray-800 wrap-break-word">
                  {highlight.value}
                </span>
              </div>
            ))}
        </div>
      </div>

      {/* Policies & Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-10 border-t border-gray-100">
        <div className="flex items-center gap-4 group">
          <div className="w-12 h-12 rounded-2xl bg-gray-900 flex items-center justify-center text-white shadow-lg shadow-gray-200">
            <Truck size={20} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
              Payment
            </p>
            <p className="text-sm font-bold text-gray-900">
              {codAllowed ? 'COD Available' : 'Prepaid Only'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 group">
          <div className="w-12 h-12 rounded-2xl bg-gray-900 flex items-center justify-center text-white shadow-lg shadow-gray-200">
            <RotateCcw size={20} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
              Return Policy
            </p>
            <p className="text-sm font-bold text-gray-900">
              {returnAllowed ? `${returnDays} Days Return` : 'No Return'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 group">
          <div className="w-12 h-12 rounded-2xl bg-gray-900 flex items-center justify-center text-white shadow-lg shadow-gray-200">
            <ShieldCheck size={20} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
              Tax Detail
            </p>
            <p className="text-sm font-bold text-gray-900">{taxPercentage}% Inclusive Tax</p>
          </div>
        </div>

        <div className="flex items-center gap-4 group">
          <div className="w-12 h-12 rounded-2xl bg-gray-900 flex items-center justify-center text-white shadow-lg shadow-gray-200">
            <Badge
              variant="secondary"
              className="bg-transparent text-white border-0 p-0 hover:bg-transparent"
            >
              {addedByAdmin ? '★' : '☆'}
            </Badge>
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
              Featured
            </p>
            <p className="text-sm font-bold text-gray-900">
              {addedByAdmin ? 'Premium Listing' : 'Standard'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
