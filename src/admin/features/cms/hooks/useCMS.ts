import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as cmsApi from '../api/cms.api'
import { toast } from 'sonner'

export const usePages = () => {
  return useQuery({
    queryKey: ['admin-cms-pages'],
    queryFn: async () => {
      const result = await cmsApi.getAllPages()
      return result?.data ?? result
    },
  })
}

export const useCMSPage = (id?: string) => {
  return useQuery({
    queryKey: ['admin-cms-page', id],
    queryFn: async () => {
      if (!id) return null
      const result = await cmsApi.getPageById(id)
      return result?.data ?? result
    },
    enabled: !!id,
  })
}


export const useCreatePage = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: cmsApi.createPage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-cms-pages'] })
      toast.success('Page created successfully')
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to create page')
    }
  })
}

export const useUpdatePage = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => 
      cmsApi.updatePage(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-cms-pages'] })
      toast.success('Page updated successfully')
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to update page')
    }
  })
}

export const useDeletePage = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => cmsApi.deletePage(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-cms-pages'] })
      toast.success('Page deleted successfully')
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to delete page')
    }
  })
}

export const useFaqs = (type: 'customer' | 'vendor' = 'customer') => {
  return useQuery({
    queryKey: ['admin-cms-faqs', type],
    queryFn: async () => {
      const result = await cmsApi.getFaqs(type)
      return Array.isArray(result) ? result : (result?.data ?? [])
    },
  })
}

export const useFaq = (id?: string) => {
  return useQuery({
    queryKey: ['admin-cms-faq', id],
    queryFn: async () => {
      if (!id) return null
      const result = await cmsApi.getFaqById(id)
      return result?.data ?? result
    },
    enabled: !!id,
  })
}

export const useCreateFaq = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: cmsApi.createFaq,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-cms-faqs'] })
      toast.success('FAQ created successfully')
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to create FAQ')
    },
  })
}

export const useUpdateFaq = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => cmsApi.updateFaq(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-cms-faqs'] })
      toast.success('FAQ updated successfully')
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to update FAQ')
    },
  })
}

export const useDeleteFaq = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => cmsApi.deleteFaq(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-cms-faqs'] })
      toast.success('FAQ deleted successfully')
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to delete FAQ')
    },
  })
}
