export default function FormStepSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      <div className="space-y-4">
        <div className="h-4 w-24 bg-gray-100 rounded" />
        <div className="h-12 w-full bg-gray-50 rounded-2xl border border-gray-100" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="h-4 w-24 bg-gray-100 rounded" />
          <div className="h-12 w-full bg-gray-50 rounded-2xl border border-gray-100" />
        </div>
        <div className="space-y-4">
          <div className="h-4 w-24 bg-gray-100 rounded" />
          <div className="h-12 w-full bg-gray-50 rounded-2xl border border-gray-100" />
        </div>
      </div>

      <div className="space-y-4">
        <div className="h-4 w-32 bg-gray-100 rounded" />
        <div className="h-32 w-full bg-gray-50 rounded-2xl border border-gray-100" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="h-20 bg-gray-50 rounded-2xl border border-gray-100" />
        <div className="h-20 bg-gray-50 rounded-2xl border border-gray-100" />
        <div className="h-20 bg-gray-50 rounded-2xl border border-gray-100" />
      </div>
    </div>
  )
}
