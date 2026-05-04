import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getVendorSettings, updateVendorSettings } from '../api/settings.api'
import { toast } from 'sonner'
import type { VendorSettingsValues } from '../schemas/settings.schema'

export const useVendorSettings = () => {
  return useQuery({
    queryKey: ['vendor', 'settings'],
    queryFn: getVendorSettings,
  })
}

export const useUpdateVendorSettings = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: VendorSettingsValues) => updateVendorSettings(data),
    onSuccess: (response) => {
      if (response.success) {
        queryClient.setQueryData(['vendor', 'settings'], response.data)
        toast.success('Settings updated successfully')
      } else {
        toast.error(response.message || 'Failed to update settings')
      }
    },
    onError: (error: any) => {
      toast.error(error?.message || 'An error occurred while updating settings')
    },
  })
}
