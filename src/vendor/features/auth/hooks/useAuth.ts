import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { AxiosError } from 'axios'
import { loginVendor, logoutVendor } from '../api/auth.api'
import { useVendorAuthStore } from '../store/auth.store'
import { toast } from 'sonner'

export const useVendorLogin = () => {
  const navigate = useNavigate()
  const setAuth = useVendorAuthStore((state) => state.setAuth)

  return useMutation({
    mutationFn: loginVendor,

    onSuccess: (response) => {
      const user = response?.data?.vendor

      if (!user) {
        console.error('Invalid login response')
        return
      }

      setAuth(user)
      toast.success(`Welcome back, ${user.name}!`)
      navigate('/vendor')
    },

    onError: (error: AxiosError<{ message?: string }>) => {
      const message = error?.response?.data?.message || 'Login failed'
      toast.error(message)
      console.error(message)
    },
  })
}

export const useVendorLogout = () => {
  const navigate = useNavigate()
  const clearAuth = useVendorAuthStore((state) => state.clearAuth)
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: logoutVendor,

    onSuccess: () => {
      clearAuth()
      queryClient.clear()
      toast.success('Logged out successfully')
      navigate('/vendor/login', { replace: true })
    },

    onError: (error: AxiosError<{ message?: string }>) => {
      const message = error?.response?.data?.message || 'Logout failed'
      toast.error(message)
      console.error(message)

      clearAuth()
      navigate('/vendor/login')
    },
  })
}
