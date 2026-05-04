import { Suspense, lazy } from 'react'
import { Route, Routes } from 'react-router-dom'

import HomePage from '../user/features/home/pages/HomePage'
import AdminLoginPage from '../admin/features/auth/pages/LoginPage'
import ERPLoginPage from '../erp/features/auth/pages/LoginPage'
import VendorLoginPage from '../vendor/features/auth/pages/LoginPage'

import AdminRoutes from './AdminRoutes'
const VendorRoutes = lazy(() => import('./VendorRoutes'))
const ERPRoutes = lazy(() => import('./ERPRoutes'))

const RouteFallback = () => (
  <div className="min-h-screen flex items-center justify-center text-sm text-slate-500">
    Loading...
  </div>
)

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />

      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/vendor/login" element={<VendorLoginPage />} />
      <Route path="/erp/login" element={<ERPLoginPage />} />

      <Route
        path="/admin/*"
        element={
          <Suspense fallback={<RouteFallback />}>
            <AdminRoutes />
          </Suspense>
        }
      />

      <Route
        path="/vendor/*"
        element={
          <Suspense fallback={<RouteFallback />}>
            <VendorRoutes />
          </Suspense>
        }
      />

      <Route
        path="/erp/*"
        element={
          <Suspense fallback={<RouteFallback />}>
            <ERPRoutes />
          </Suspense>
        }
      />
    </Routes>
  )
}

export default AppRoutes
