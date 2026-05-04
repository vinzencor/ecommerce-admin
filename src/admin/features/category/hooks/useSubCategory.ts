import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getSubCategories,
  getCategoryById,
  createTitleCategory as createSubCategory,
  updateTitleCategory as updateSubCategory,
  toggleCategoryStatus,
  getAllCategories,
} from '../api/category.api'

const SUB_CATEGORY_KEY = 'sub-categories'

export function useAllCategories(level: string) {
  return useQuery({
    queryKey: ['all-categories', level],
    queryFn: () => getAllCategories(level),
  })
}

export function useSubCategories(page = 1, limit = 10, search = '', isActive?: boolean) {
  return useQuery({
    queryKey: [SUB_CATEGORY_KEY, page, limit, search, isActive],
    queryFn: () => getSubCategories(page, limit, search, isActive),
  })
}

export function useSubCategoryById(id: string | undefined) {
  return useQuery({
    queryKey: ['sub-category', id],
    queryFn: () => getCategoryById(id!),
    enabled: !!id,
  })
}

export function useCreateSubCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (formData: FormData) => createSubCategory(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [SUB_CATEGORY_KEY] })
    },
  })
}

export function useUpdateSubCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, formData }: { id: string; formData: FormData }) =>
      updateSubCategory(id, formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [SUB_CATEGORY_KEY] })
      queryClient.invalidateQueries({ queryKey: ['sub-category'] })
    },
  })
}

export function useToggleSubCategoryStatus() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => toggleCategoryStatus(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [SUB_CATEGORY_KEY] })
    },
  })
}
