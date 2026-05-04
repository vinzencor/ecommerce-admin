import { useQuery } from '@tanstack/react-query'
import { getCategories } from '../api/brand.api'
import type { Category } from '../api/brand.api'

export function useCategories() {
  const { data, isLoading } = useQuery<Category[]>({
    queryKey: ['categories', 'TITLE'],
    queryFn: getCategories,
    staleTime: 1000 * 60 * 5, // 5 minutes
  })

  return {
    categories: data || [],
    loading: isLoading,
  }
}
