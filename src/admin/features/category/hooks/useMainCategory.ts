import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getMainCategories,
  getCategoryById,
  createTitleCategory as createMainCategory,
  updateTitleCategory as updateMainCategory,
  toggleCategoryStatus,
  getAllCategories,
} from '../api/category.api'

const MAIN_CATEGORY_KEY = 'main-categories'

export function useMainCategories(page = 1, limit = 10, search = '', isActive?: boolean) {
  return useQuery({
    queryKey: [MAIN_CATEGORY_KEY, page, limit, search, isActive],
    queryFn: () => getMainCategories(page, limit, search, isActive),
  })
}

export function useMainCategoryById(id: string | undefined) {
  return useQuery({
    queryKey: ['main-category', id],
    queryFn: () => getCategoryById(id!),
    enabled: !!id,
  })
}

export function useCreateMainCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (formData: FormData) => createMainCategory(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [MAIN_CATEGORY_KEY] })
    },
  })
}

export function useUpdateMainCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, formData }: { id: string; formData: FormData }) =>
      updateMainCategory(id, formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [MAIN_CATEGORY_KEY] })
      queryClient.invalidateQueries({ queryKey: ['main-category'] })
    },
  })
}

export function useToggleMainCategoryStatus() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => toggleCategoryStatus(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [MAIN_CATEGORY_KEY] })
    },
  })
}

export function useAllMainCategories() {
  return useQuery({
    queryKey: ['all-main-categories'],
    queryFn: () => getAllCategories('MAIN'),
  })
}
