import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as subadminApi from '../api/subadmin.api'
import { toast } from 'sonner'

export const useAllAdmins = () => {
  return useQuery({
    queryKey: ['admin-management'],
    queryFn: subadminApi.getAllAdmins,
  })
}

export const useCreateSubadmin = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: subadminApi.createSubadmin,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-management'] })
      toast.success('Subadmin created successfully')
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to create subadmin')
    }
  })
}

export const useUpdateAdmin = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => 
      subadminApi.updateAdmin(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-management'] })
      toast.success('Admin updated successfully')
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to update admin')
    }
  })
}

export const useDeleteAdmin = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => subadminApi.deleteAdmin(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-management'] })
      toast.success('Admin deleted successfully')
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to delete admin')
    }
  })
}
