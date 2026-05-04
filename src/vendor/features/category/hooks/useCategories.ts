import { useQuery } from '@tanstack/react-query'
import {
  getCategoriesByLevel,
  getAllCategories,
  type CategoryQueryParams,
} from '../api/category.api'

const CATEGORY_KEY = 'categories'

export function useTitleCategories(params?: CategoryQueryParams) {
  return useQuery({
    queryKey: [CATEGORY_KEY, 'TITLE', params],
    queryFn: () => getCategoriesByLevel('TITLE', params),
  })
}

export function useMainCategories(params?: CategoryQueryParams) {
  return useQuery({
    queryKey: [CATEGORY_KEY, 'MAIN', params],
    queryFn: () => getCategoriesByLevel('MAIN', params),
  })
}

export function useSubCategories(params?: CategoryQueryParams) {
  return useQuery({
    queryKey: [CATEGORY_KEY, 'SUB', params],
    queryFn: () => getCategoriesByLevel('SUB', params),
  })
}

export function useAllCategories(level: string) {
  return useQuery({
    queryKey: [CATEGORY_KEY, 'ALL', level],
    queryFn: () => getAllCategories(level),
  })
}
