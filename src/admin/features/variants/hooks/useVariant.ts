import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import {
  getVariants,
  getVariantById,
  createVariant,
  updateVariant,
  toggleVariantStatus,
  getVariantsByCategory,
  type Variant,
  type VariantQueryParams,
  type VariantResponse,
} from '../api/variant.api'

const VARIANT_KEY = 'variants'

export function useVariants(params?: VariantQueryParams) {
  return useQuery({
    queryKey: [VARIANT_KEY, params],
    queryFn: () => getVariants(params),
  })
}

export function useVariantById(id: string | undefined) {
  return useQuery({
    queryKey: [VARIANT_KEY, id],
    queryFn: () => getVariantById(id!),
    enabled: !!id,
  })
}

export function useCreateVariant() {
  const queryClient = useQueryClient()
  return useMutation<
    VariantResponse,
    AxiosError<{ message: string }>,
    Omit<Variant, 'id' | 'createdAt' | 'values'>
  >({
    mutationFn: (data: Omit<Variant, 'id' | 'createdAt' | 'values'>) => createVariant(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [VARIANT_KEY] })
    },
  })
}

export function useUpdateVariant() {
  const queryClient = useQueryClient()
  return useMutation<
    VariantResponse,
    AxiosError<{ message: string }>,
    { id: string; data: Partial<Omit<Variant, 'id' | 'createdAt' | 'values'>> }
  >({
    mutationFn: ({
      id,
      data,
    }: {
      id: string
      data: Partial<Omit<Variant, 'id' | 'createdAt' | 'values'>>
    }) => updateVariant(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [VARIANT_KEY] })
    },
  })
}

export function useToggleVariantStatus() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      toggleVariantStatus(id, isActive),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [VARIANT_KEY] })
    },
  })
}
export function useVariantsByCategory(categoryId: string | undefined) {
  return useQuery({
    queryKey: [VARIANT_KEY, 'category', categoryId],
    queryFn: () => getVariantsByCategory(categoryId!),
    enabled: !!categoryId,
  })
}
