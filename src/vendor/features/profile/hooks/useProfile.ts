import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { AxiosError } from 'axios'
import { getProfile, updateProfile } from '../api/profile.api'
import { toast } from 'sonner'

export function useProfile() {
  return useQuery({
    queryKey: ['vendor-profile'],
    queryFn: getProfile,
  })
}

export function useUpdateProfile() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (formData: FormData) => updateProfile(formData),
    onSuccess: (response) => {
      if (response.success) {
        queryClient.invalidateQueries({ queryKey: ['vendor-profile'] })
        toast.success('Profile updated successfully')
      } else {
        toast.error(response.message || 'Failed to update profile')
      }
    },
    onError: (error: AxiosError<{ message?: string }>) => {
      const message = error?.response?.data?.message || 'Something went wrong'
      toast.error(message)
    },
  })
}
