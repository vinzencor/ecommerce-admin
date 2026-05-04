import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getBrands,
  createBrand,
  updateBrand,
  deleteBrand,
  updateBrandStatus,
  getBrandsByCategory,
} from '../api/brand.api'
import type { Brand, BrandFormValues } from '../schemas/brand.schema'
import { toast } from 'sonner'

//  GET BRANDS
export function useBrands(search?: string, status?: string) {
  const queryClient = useQueryClient()

  const { data, isLoading } = useQuery<Brand[]>({
    queryKey: ['brands', search, status],
    queryFn: () => getBrands({ search, status }),
  })

  //  CREATE
  const createMutation = useMutation({
    mutationFn: createBrand,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['brands'] })
      toast.success('Brand added successfully')
    },
    onError: () => toast.error('Failed to add brand'),
  })

  //  UPDATE
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<BrandFormValues> }) =>
      updateBrand(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['brands'] })
      toast.success('Brand updated successfully')
    },
  })

  //  DELETE
  const deleteMutation = useMutation({
    mutationFn: deleteBrand,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['brands'] })
      toast.success('Brand deleted successfully')
    },
  })

  return {
    brands: Array.isArray(data) ? data : [],
    loading: isLoading,
    createBrand: createMutation.mutateAsync,
    updateBrand: updateMutation.mutateAsync,
    deleteBrand: deleteMutation.mutateAsync,
  }
}

// TOGGLE STATUS (OPTIMISTIC)
export function useUpdateBrandStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      updateBrandStatus(id, isActive),

    onMutate: async ({ id, isActive }) => {
      await queryClient.cancelQueries({ queryKey: ['brands'] })

      const previous = queryClient.getQueryData<Brand[]>(['brands'])

      queryClient.setQueryData<Brand[]>(['brands'], (old = []) =>
        old.map((b) => (b.id === id ? { ...b, isActive } : b))
      )

      return { previous }
    },

    onError: (_err, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(['brands'], context.previous)
      }
      toast.error('Failed to update status')
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['brands'] })
    },

    onSuccess: (_, vars) => {
      toast.success(`Brand ${vars.isActive ? 'activated' : 'deactivated'}`)
    },
  })
}

export function useBrandsByCategory(categoryId?: string) {
  const { data, isLoading } = useQuery<Brand[]>({
    queryKey: ['brands', 'category', categoryId],
    queryFn: () => getBrandsByCategory(categoryId!),
    enabled: !!categoryId,
  })

  return {
    brands: Array.isArray(data) ? data : [],
    loading: isLoading,
  }
}
