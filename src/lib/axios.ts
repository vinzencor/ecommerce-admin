import axios from 'axios'
import { refreshToken } from '@/admin/features/auth/api/auth.api'
import { useAuthStore } from '@/admin/features/auth/store/auth.store'
import { refreshVendorToken } from '@/vendor/features/auth/api/auth.api'
import { useVendorAuthStore } from '@/vendor/features/auth/store/auth.store'

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL || 'http://localhost:5000/api',
  withCredentials: true,
})

interface FailedRequest {
  resolve: (token: string | null) => void
  reject: (error: unknown) => void
}

let isRefreshing = false
let failedQueue: FailedRequest[] = []

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error)
    } else {
      prom.resolve(token)
    }
  })
  failedQueue = []
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    if (error.response?.status === 401) {
      const isAdmin = originalRequest.url.includes('/admin/')
      const isVendor = originalRequest.url.includes('/vendor/')

      if (
        originalRequest.url.includes('/admin/login') ||
        originalRequest.url.includes('/admin/refresh-token') ||
        originalRequest.url.includes('/vendor/login') ||
        originalRequest.url.includes('/vendor/refresh-token') ||
        originalRequest._retry
      ) {
        if (isAdmin) useAuthStore.getState().clearAuth()
        if (isVendor) useVendorAuthStore.getState().clearAuth()
        return Promise.reject(error)
      }

      if (isRefreshing) {
        return new Promise(function (resolve, reject) {
          failedQueue.push({ resolve, reject })
        })
          .then(() => {
            return api(originalRequest)
          })
          .catch((err) => {
            return Promise.reject(err)
          })
      }

      originalRequest._retry = true
      isRefreshing = true

      try {
        if (isAdmin) {
          await refreshToken()
        } else if (isVendor) {
          await refreshVendorToken()
        } else {
          // If it's neither admin nor vendor, just reject or handle as generic
          return Promise.reject(error)
        }

        processQueue(null)
        return api(originalRequest)
      } catch (refreshError) {
        processQueue(refreshError, null)
        if (isAdmin) useAuthStore.getState().clearAuth()
        if (isVendor) useVendorAuthStore.getState().clearAuth()
        return Promise.reject(refreshError)
      } finally {
        isRefreshing = false
      }
    }

    return Promise.reject(error)
  }
)

export default api
