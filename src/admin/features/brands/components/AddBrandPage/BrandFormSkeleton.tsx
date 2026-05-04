import { Skeleton } from '@/components/ui/skeleton'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Star, Image as ImageIcon } from 'lucide-react'

export function BrandFormSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left Column - Brand Details */}
      <div className="lg:col-span-2 space-y-6">
        <Card className="border-gray-100 shadow-sm rounded-2xl overflow-hidden ring-1 ring-gray-900/5 h-full">
          <CardHeader className="bg-gray-50/50 border-b border-gray-100">
            <CardTitle className="text-sm font-bold uppercase tracking-widest text-gray-500 flex items-center gap-2">
              <Star size={16} />
              Brand Details
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 space-y-8">
            <div className="space-y-3">
              <Skeleton className="h-4 w-24 ml-1" />
              <Skeleton className="h-12 w-full rounded-xl" />
            </div>
            <div className="space-y-3">
              <Skeleton className="h-4 w-32 ml-1" />
              <Skeleton className="h-12 w-full rounded-xl" />
            </div>
            <div className="p-4 bg-blue-50/10 rounded-xl border border-blue-50/50">
              <div className="flex gap-3">
                <Skeleton className="h-5 w-5 rounded-full shrink-0" />
                <div className="space-y-2 w-full">
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-2/3" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Column - Brand Assets & Save */}
      <div className="space-y-6">
        <Card className="border-gray-100 shadow-sm rounded-2xl overflow-hidden ring-1 ring-gray-900/5">
          <CardHeader className="bg-amber-50/50 border-b border-amber-100">
            <CardTitle className="text-sm font-bold uppercase tracking-widest text-amber-700 flex items-center gap-2">
              <ImageIcon size={16} />
              Brand Assets
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="border-2 border-dashed border-gray-100 rounded-2xl p-12 flex flex-col items-center justify-center space-y-4">
              <Skeleton className="h-16 w-16 rounded-2xl" />
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-48" />
            </div>
          </CardContent>
        </Card>

        <Skeleton className="h-12 w-full rounded-xl shadow-lg" />
      </div>
    </div>
  )
}
