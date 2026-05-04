import { Route, Routes } from 'react-router-dom'

import VendorProtectedRoute from './VendorProtectedRoute'
import VendorLayout from '../vendor/components/layout/VendorLayout'
import VendorDashboardPage from '../vendor/features/dashboard/pages/VendorDashboardPage'
import VendorReviewPage from '../vendor/features/reviews/pages/ReviewPage'
import SupportPage from '../vendor/features/support/pages/SupportPage'
import VendorReviewDetailsPage from '../vendor/features/reviews/pages/ReviewDetailsPage'
import VendorSupportDetailPage from '../vendor/features/support/pages/SupportDetailPage'
import VendorOrderListPage from '../vendor/features/orders/pages/OrderListPage'
import VendorOrderDetailsPage from '../vendor/features/orders/pages/OrderDetailsPage'
import VendorProductListPage from '../vendor/features/products/pages/ProductListPage'
import VendorAddProductPage from '../vendor/features/products/pages/AddProductPage'
import VendorEditProductPage from '../vendor/features/products/pages/EditProductPage'
import VendorProductDetailsPage from '../vendor/features/products/pages/ProductDetailsPage'
import VendorProductExpiryPage from '../vendor/features/expiry/pages/ProductExpiryPage'
import VendorPayoutListPage from '../vendor/features/financial/pages/PayoutListPage'
import VendorPayoutDetailsPage from '../vendor/features/financial/pages/PayoutDetailsPage'
import VendorSettingsPage from '../vendor/features/settings/pages/SettingsPage'
import VendorProfilePage from '../vendor/features/profile/pages/ProfilePage'
import VendorEditProfilePage from '../vendor/features/profile/pages/EditProfilePage'
import VendorVariantManagePage from '../vendor/features/variants/pages/VariantManagePage'
import VendorBrandManagePage from '../vendor/features/brands/pages/BrandManagePage'
import VendorTitleCategoryPage from '../vendor/features/category/pages/TitleCategoryPage'
import VendorMainCategoryPage from '../vendor/features/category/pages/MainCategoryPage'
import VendorSubCategoryPage from '../vendor/features/category/pages/SubCategoryPage'

export default function VendorRoutes() {
  return (
    <Routes>
      <Route element={<VendorProtectedRoute />}>
        <Route element={<VendorLayout />}>
          <Route index element={<VendorDashboardPage />} />
          <Route path="reviews" element={<VendorReviewPage />} />
          <Route path="reviews/:id" element={<VendorReviewDetailsPage />} />
          <Route path="support" element={<SupportPage />} />
          <Route path="support/:id" element={<VendorSupportDetailPage />} />
          <Route path="orders" element={<VendorOrderListPage />} />
          <Route path="orders/:id" element={<VendorOrderDetailsPage />} />

          <Route path="products" element={<VendorProductListPage />} />
          <Route path="products/add" element={<VendorAddProductPage />} />
          <Route path="products/edit/:id" element={<VendorEditProductPage />} />
          <Route path="products/:id" element={<VendorProductDetailsPage />} />
          <Route path="expiry" element={<VendorProductExpiryPage />} />
          <Route path="variants" element={<VendorVariantManagePage />} />
          <Route path="brands" element={<VendorBrandManagePage />} />
          <Route path="categories/title" element={<VendorTitleCategoryPage />} />
          <Route path="categories/main" element={<VendorMainCategoryPage />} />
          <Route path="categories/sub" element={<VendorSubCategoryPage />} />

          <Route path="financial" element={<VendorPayoutListPage />} />
          <Route path="financial/:id" element={<VendorPayoutDetailsPage />} />

          <Route path="settings" element={<VendorSettingsPage />} />
          <Route path="profile" element={<VendorProfilePage />} />
          <Route path="profile/edit" element={<VendorEditProfilePage />} />
        </Route>
      </Route>
    </Routes>
  )
}
