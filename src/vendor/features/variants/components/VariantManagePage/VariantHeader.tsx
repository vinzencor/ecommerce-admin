import { Layers } from 'lucide-react'

export default function VariantHeader() {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-gray-900 rounded-2xl shadow-lg shadow-gray-200">
          <Layers className="text-white" size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Variants</h1>
          <p className="text-gray-500 font-medium">
            Manage product attributes like color, size, and weight
          </p>
        </div>
      </div>
    </div>
  )
}
