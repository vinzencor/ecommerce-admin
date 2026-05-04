import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getTitleCategories,
  getCategoryById,
  createTitleCategory,
  updateTitleCategory,
  toggleCategoryStatus,
  getAllCategories,
} from '../api/category.api'

const TITLE_CATEGORY_KEY = 'title-categories'

export function useTitleCategories(page = 1, limit = 10, search = '', isActive?: boolean) {
  return useQuery({
    queryKey: [TITLE_CATEGORY_KEY, page, limit, search, isActive],
    queryFn: () => getTitleCategories(page, limit, search, isActive),
  })
}

export function useCategoryById(id: string | undefined) {
  return useQuery({
    queryKey: ['category', id],
    queryFn: () => getCategoryById(id!),
    enabled: !!id,
  })
}

export function useCreateTitleCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (formData: FormData) => createTitleCategory(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [TITLE_CATEGORY_KEY] })
    },
  })
}

export function useUpdateTitleCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, formData }: { id: string; formData: FormData }) =>
      updateTitleCategory(id, formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [TITLE_CATEGORY_KEY] })
      queryClient.invalidateQueries({ queryKey: ['category'] })
    },
  })
}

export function useToggleCategoryStatus() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => toggleCategoryStatus(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [TITLE_CATEGORY_KEY] })
    },
  })
}

export function useAllTitleCategories() {
  return useQuery({
    queryKey: ['all-title-categories'],
    queryFn: () => getAllCategories('TITLE'),
  })
}
