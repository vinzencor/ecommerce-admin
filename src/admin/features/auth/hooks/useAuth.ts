import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { AxiosError } from 'axios'
import { loginAdmin, logoutAdmin } from '../api/auth.api'
import { useAuthStore } from '../store/auth.store'
import { toast } from 'sonner'

export const useLogin = () => {
  const navigate = useNavigate()
  const setAuth = useAuthStore((state) => state.setAuth)

  return useMutation({
    mutationFn: loginAdmin,

    onSuccess: (response) => {
      const user = response?.data?.admin

      if (!user) {
        console.error('Invalid login response')
        return
      }

      setAuth(user)
      toast.success(`Welcome back, ${user.name}!`)
      navigate('/admin')
    },

    onError: (error: AxiosError<{ message?: string }>) => {
      const message = error?.response?.data?.message || 'Login failed'
      toast.error(message)
      console.error(message)
    },
  })
}

export const useLogout = () => {
  const navigate = useNavigate()
  const clearAuth = useAuthStore((state) => state.clearAuth)
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: logoutAdmin,

    onSuccess: () => {
      clearAuth()
      queryClient.clear()
      toast.success('Logged out successfully')
      navigate('/admin/login', { replace: true })
    },

    onError: (error: AxiosError<{ message?: string }>) => {
      const message = error?.response?.data?.message || 'Logout failed'
      toast.error(message)
      console.error(message)

      clearAuth()
      navigate('/admin/login')
    },
  })
}
