export default function ProductDetailsSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 animate-pulse">
      {/* Gallery Skeleton */}
      <div className="lg:col-span-5 space-y-4">
        <div className="aspect-square rounded-3xl bg-gray-100 border border-gray-50" />
        <div className="grid grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="aspect-square rounded-2xl bg-gray-50 border border-gray-50" />
          ))}
        </div>
      </div>

      {/* Info Skeleton */}
      <div className="lg:col-span-7 bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm space-y-8">
        <div className="space-y-4">
          <div className="h-4 w-32 bg-gray-100 rounded" />
          <div className="h-6 w-full bg-gray-50 rounded" />
          <div className="h-6 w-3/4 bg-gray-50 rounded" />
        </div>

        <div className="space-y-4">
          <div className="h-4 w-40 bg-gray-100 rounded" />
          <div className="grid grid-cols-2 gap-4">
            <div className="h-10 bg-gray-50 rounded-xl" />
            <div className="h-10 bg-gray-50 rounded-xl" />
          </div>
        </div>

        <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-20 bg-gray-50 rounded-2xl border border-gray-100" />
          ))}
        </div>
      </div>
    </div>
  )
}
