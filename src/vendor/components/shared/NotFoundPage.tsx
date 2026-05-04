import { Link } from 'react-router-dom'
import { FileQuestion, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function VendorNotFound() {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center px-4">
      <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center text-gray-700 mb-6 border border-gray-200">
        <FileQuestion size={48} />
      </div>

      <h1 className="text-4xl font-bold text-gray-900 mb-2">404</h1>
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Page Not Found</h2>
      <p className="text-gray-500 max-w-md mb-8">
        Oops! The page you are looking for doesn't exist or has been moved.
      </p>

      <Button asChild className="bg-gray-900 hover:bg-black text-white shadow-lg shadow-gray-200">
        <Link to="/vendor" className="flex items-center gap-2">
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>
      </Button>
    </div>
  )
}
