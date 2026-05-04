import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { settingsApi } from '../api/settings.api'
import { toast } from 'sonner'
import type { SettingsValues } from '../schemas/settings.schema'

export function useSettings() {
  return useQuery({
    queryKey: ['admin', 'settings'],
    queryFn: settingsApi.getSettings,
  })
}

export function useUpdateSettings() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (settings: SettingsValues) => settingsApi.updateSettings(settings),
    onSuccess: (response) => {
      if (response.success) {
        queryClient.invalidateQueries({ queryKey: ['admin', 'settings'] })
        toast.success(response.message || 'Settings saved successfully')
      } else {
        toast.error(response.message || 'Failed to save settings')
      }
    },
    onError: (error: unknown) => {
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred'
      toast.error(errorMessage)
    },
  })
}
