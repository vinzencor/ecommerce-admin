import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useAllCategories } from '@/admin/features/category/hooks/useSubCategory'

interface ProductFilterProps {
  searchTerm: string
  setSearchTerm: (value: string) => void
  categoryId: string
  setCategoryId: (value: string) => void
  isActive: string
  setIsActive: (value: string) => void
}

export default function ProductFilter({
  searchTerm,
  setSearchTerm,
  categoryId,
  setCategoryId,
  isActive,
  setIsActive,
}: ProductFilterProps) {
  const { data: categoriesData, isLoading: isLoadingCats } = useAllCategories('SUB')
  const categories = categoriesData?.data || []

  return (
    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col lg:flex-row gap-4">
      {/* Search Input */}
      <div className="relative flex-1 group">
        <Search
          size={18}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-900 transition-colors"
        />
        <Input
          placeholder="Search products..."
          className="pl-11 h-12 bg-gray-50/50 border-gray-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-medium"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        {/* Category Filter */}
        <Select value={categoryId} onValueChange={setCategoryId}>
          <SelectTrigger className="h-12 min-h-12 w-full sm:w-50 bg-gray-50/50 border-gray-200 rounded-xl font-bold">
            <SelectValue placeholder={isLoadingCats ? 'Loading...' : 'All Categories'} />
          </SelectTrigger>
          <SelectContent className="rounded-xl border-gray-100 shadow-xl">
            <SelectItem value="all" className="font-medium rounded-lg">
              All Categories
            </SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat.id} value={cat.id} className="font-medium rounded-lg">
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={isActive} onValueChange={setIsActive}>
          <SelectTrigger className="h-12 min-h-12 w-full sm:w-40 bg-gray-50/50 border-gray-200 rounded-xl font-bold">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent className="rounded-xl border-gray-100 shadow-xl">
            <SelectItem value="all" className="font-medium rounded-lg">
              All Status
            </SelectItem>
            <SelectItem value="true" className="font-medium rounded-lg">
              Active
            </SelectItem>
            <SelectItem value="false" className="font-medium rounded-lg">
              Inactive
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
