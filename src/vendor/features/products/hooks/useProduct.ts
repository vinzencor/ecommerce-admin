import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  toggleProductStatus,
  getProductStats,
} from '../api/product.api'

const PRODUCT_KEY = 'products'

export function useProducts(
  page = 1,
  limit = 10,
  search = '',
  categoryId = '',
  isActive?: boolean
) {
  return useQuery({
    queryKey: [PRODUCT_KEY, page, limit, search, categoryId, isActive],
    queryFn: () => getProducts(page, limit, search, categoryId, isActive),
  })
}

export function useProductDetail(id: string | undefined) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => getProductById(id!),
    enabled: !!id,
  })
}

export function useProductStats() {
  return useQuery({
    queryKey: [PRODUCT_KEY, 'stats'],
    queryFn: getProductStats,
  })
}

export function useProductActions() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const createMutation = useMutation({
    mutationFn: (formData: FormData) => createProduct(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [PRODUCT_KEY] })
      toast.success('Product created successfully')
      navigate('/vendor/products')
    },
    onError: (error: { response?: { data?: { message?: string } } }) => {
      toast.error(error?.response?.data?.message || 'Failed to create product')
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, formData }: { id: string; formData: FormData }) =>
      updateProduct(id, formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [PRODUCT_KEY] })
      queryClient.invalidateQueries({ queryKey: ['product'] })
      toast.success('Product updated successfully')
      navigate('/vendor/products')
    },
    onError: (error: { response?: { data?: { message?: string } } }) => {
      toast.error(error?.response?.data?.message || 'Failed to update product')
    },
  })

  const toggleStatusMutation = useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      toggleProductStatus(id, isActive),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [PRODUCT_KEY] })
      queryClient.invalidateQueries({ queryKey: [PRODUCT_KEY, 'stats'] })
      toast.success('Status updated successfully')
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [PRODUCT_KEY] })
      toast.success('Product deleted successfully')
    },
  })

  return {
    createProduct: createMutation,
    updateProduct: updateMutation,
    toggleStatus: toggleStatusMutation,
    deleteProduct: deleteMutation,
    isPending: createMutation.isPending || updateMutation.isPending,
  }
}
