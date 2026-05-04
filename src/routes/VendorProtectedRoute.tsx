import { Navigate, Outlet } from 'react-router-dom'
import { useVendorAuthStore } from '../vendor/features/auth/store/auth.store'

export default function VendorProtectedRoute() {
  const isAuthenticated = useVendorAuthStore((state) => state.isAuthenticated)

  if (!isAuthenticated) {
    return <Navigate to="/vendor/login" replace />
  }

  return <Outlet />
}
