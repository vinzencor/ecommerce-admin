import { Star } from 'lucide-react'

export default function ReviewHeader() {
  return (
    <div className="flex items-center gap-4">
      <div className="p-3 bg-gray-900 rounded-2xl shadow-lg shadow-gray-200">
        <Star className="text-white" size={24} />
      </div>
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Reviews</h1>
        <p className="text-gray-500 font-medium">
          Monitor and manage customer feedback for your products
        </p>
      </div>
    </div>
  )
}
