import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { AxiosError } from 'axios'
import { loginERP, logoutERP } from '../api/auth.api'
import { useERPAuthStore } from '../store/auth.store'
import { toast } from 'sonner'

export const useERPLogin = () => {
  const navigate = useNavigate()
  const setAuth = useERPAuthStore((state) => state.setAuth)

  return useMutation({
    mutationFn: loginERP,

    onSuccess: (response) => {
      // Adjusted based on probable ERP response structure
      const user = response?.data?.user || response?.data?.admin

      if (!user) {
        console.error('Invalid ERP login response')
        // For development/mock purposes, if response is empty but successful
        // we might want to set a dummy user or handle it
        return
      }

      setAuth(user)
      toast.success(`Welcome to ERP, ${user.name}!`)
      navigate('/erp')
    },

    onError: (error: AxiosError<{ message?: string }>) => {
      const message = error?.response?.data?.message || 'ERP Login failed'
      toast.error(message)
    },
  })
}

export const useERPLogout = () => {
  const navigate = useNavigate()
  const clearAuth = useERPAuthStore((state) => state.clearAuth)
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: logoutERP,

    onSuccess: () => {
      clearAuth()
      queryClient.clear()
      toast.success('Logged out from ERP')
      navigate('/erp/login', { replace: true })
    },

    onError: (error: AxiosError<{ message?: string }>) => {
      const message = error?.response?.data?.message || 'Logout failed'
      toast.error(message)
      clearAuth()
      navigate('/erp/login')
    },
  })
}
