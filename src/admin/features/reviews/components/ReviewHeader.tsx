import { Star } from 'lucide-react'

export default function ReviewHeader() {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-gray-900 rounded-2xl shadow-lg shadow-gray-200">
          <Star className="text-white" size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Review Management</h1>
          <p className="text-gray-500 font-medium tracking-tight">
            Monitor and manage customer feedback for your products
          </p>
        </div>
      </div>
    </div>
  )
}
