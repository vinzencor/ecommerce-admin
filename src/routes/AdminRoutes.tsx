import { Route, Routes } from 'react-router-dom'

import PageWrapper from '../admin/components/layout/PageWrapper'
import DashboardPage from '../admin/features/dashboard/pages/DashboardPage'
import ReportsIndexPage from '../admin/features/reports/components/pages/ReportsIndexPage'
import ReportDetailsPage from '../admin/features/reports/components/pages/ReportDetailsPage'
import AdminNotFound from '../admin/components/shared/NotFoundPage'

import TitleCategoryPage from '../admin/features/category/pages/TitleCategoryPage'
import AddTitleCategoryPage from '../admin/features/category/components/TitleCategoryPage/AddTitleCategoryPage'

import MainCategoryPage from '../admin/features/category/pages/MainCategoryPage'
import AddMainCategoryPage from '../admin/features/category/components/MainCategoryPage/AddMainCategoryPage'

import SubCategoryPage from '../admin/features/category/pages/SubCategoryPage'
import AddSubCategoryPage from '../admin/features/category/components/SubCategoryPage/AddSubCategoryPage'

import UserManagePage from '../admin/features/users/pages/UserManagePage'
import UserDetailsPage from '../admin/features/users/pages/UserDetailsPage'

import BannerManagePage from '../admin/features/banners/pages/BannerManagePage'
import AddBannerPage from '../admin/features/banners/pages/AddBannerPage'
import EditBannerPage from '@/admin/features/banners/pages/EditBannerPage'

import VendorManagePage from '../admin/features/vendors/pages/VendorManagePage'
import EditVendorPage from '../admin/features/vendors/pages/EditVendorPage'
import VendorDetailsPage from '../admin/features/vendors/pages/VendorDetailsPage'
import AddVendorPage from '../admin/features/vendors/pages/AddVendorPage'

import SubadminManagePage from '../admin/features/subadmins/pages/SubadminManagePage'
import AddSubadminPage from '../admin/features/subadmins/pages/AddSubadminPage'

import ProductListPage from '../admin/features/products/pages/ProductListPage'
import AddProductPage from '../admin/features/products/pages/AddProductPage'
import EditProductPage from '../admin/features/products/pages/EditProductPage'
import ProductDetailsPage from '../admin/features/products/pages/ProductDetailsPage'
import ProductExpiryPage from '../admin/features/expiry/pages/ProductExpiryPage'

import OrderListPage from '../admin/features/orders/pages/OrderListPage'
import OrderDetailsPage from '../admin/features/orders/pages/OrderDetailsPage'
import CommissionManagePage from '../admin/features/commissions/pages/CommissionManagePage'

import NotificationListPage from '../admin/features/notifications/pages/NotificationListPage'
import NotificationFormPage from '../admin/features/notifications/pages/NotificationFormPage'
import NotificationDetailsPage from '../admin/features/notifications/pages/NotificationDetailsPage'
import SupportManagePage from '../admin/features/support/pages/SupportManagePage'
import SupportCreatePage from '../admin/features/support/pages/SupportDetailPage'

import VariantManagePage from '../admin/features/variants/pages/VariantManagePage'
import AddVariantPage from '../admin/features/variants/pages/AddVariantPage'
import EditVariantPage from '../admin/features/variants/pages/EditVariantPage'

import OfferManagePage from '../admin/features/offers/pages/OfferManagePage'
import AddOfferPage from '../admin/features/offers/pages/AddOfferPage'
import EditOfferPage from '../admin/features/offers/pages/EditOfferPage'

import DealsPage from '../admin/features/deals/pages/DealsPage'
import AddDealPage from '../admin/features/deals/pages/AddDealPage'
import EditDealPage from '../admin/features/deals/pages/EditDealPage'

import AuditLogPage from '../admin/features/audit-logs/pages/AuditLogPage'
import AuditLogDetailsPage from '../admin/features/audit-logs/pages/AuditLogDetailsPage'

import CouponPage from '../admin/features/coupons/pages/CouponPage'
import AddCouponPage from '../admin/features/coupons/pages/AddCouponPage'
import EditCouponPage from '../admin/features/coupons/pages/EditCouponPage'
import ReferralDashboardPage from '../admin/features/referral/pages/ReferralDashboardPage'
import ReferralSettingsPage from '../admin/features/referral/pages/ReferralSettingsPage'

import ReturnListPage from '../admin/features/return/pages/ReturnListPage'
import ReturnViewPage from '../admin/features/return/pages/ReturnViewPage'
import ReturnOptionsPage from '../admin/features/return-reasons/pages/ReturnReasonPage'
import AdminReviewPage from '../admin/features/reviews/pages/ReviewPage'
import ReviewDetailsPage from '../admin/features/reviews/pages/ReviewDetailsPage'

import PaymentListPage from '../admin/features/payouts/pages/PaymentListPage'
import PaymentDetailsPage from '../admin/features/payouts/pages/PaymentDetailsPage'

import RewardManagePage from '../admin/features/rewards/pages/RewardManagePage'
import AddRewardPage from '../admin/features/rewards/pages/AddRewardPage'
import EditRewardPage from '../admin/features/rewards/pages/EditRewardPage'

import AffiliatesPage from '../admin/features/affiliates/pages/AffiliatesPage'
import AddAffiliatePage from '../admin/features/affiliates/pages/AddAffiliatePage'
import AffiliateInflowPage from '../admin/features/affiliates/pages/AffiliateInflowPage'

import RefundManagePage from '../admin/features/refunds/pages/RefundManagePage'
import RefundDetailPage from '../admin/features/refunds/pages/RefundDetailPage'

import BrandsPage from '../admin/features/brands/pages/BrandManagePage'
import AddBrandPage from '../admin/features/brands/pages/AddBrandPage'
import EditBrandPage from '../admin/features/brands/pages/EditBrandPage'

import CMSPagesPage from '../admin/features/cms/pages/CMSPagesPage'
import EditCMSPage from '../admin/features/cms/pages/EditCMSPage'
import CMSFaqsPage from '../admin/features/cms/pages/CMSFaqsPage'
import AddEditFaqPage from '../admin/features/cms/pages/AddEditFaqPage'

import TestimonialPage from '../admin/features/testimonials/pages/TestimonialPage'
import AddTestimonialPage from '../admin/features/testimonials/pages/AddTestimonialPage'
import EditTestimonialPage from '../admin/features/testimonials/pages/EditTestimonialPage'
import CoinSettingsPage from '../admin/features/coins/pages/CoinSettingsPage'

import ProtectedRoute from './ProtectedRoute'
import AdminErrorBoundary from '../admin/components/shared/AdminErrorBoundary'
import SettingsPage from '../admin/features/settings/pages/SettingsPage'

export default function AdminRoutes() {
  return (
    <Routes>
      <Route element={<ProtectedRoute />}>
        <Route
          element={
            <AdminErrorBoundary>
              <PageWrapper />
            </AdminErrorBoundary>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="reports" element={<ReportsIndexPage />} />
          <Route path="reports/:reportId" element={<ReportDetailsPage />} />

          <Route path="categories" element={<TitleCategoryPage />} />
          <Route path="categories/add" element={<AddTitleCategoryPage />} />
          <Route path="categories/edit/:id" element={<AddTitleCategoryPage />} />

          <Route path="main-categories" element={<MainCategoryPage />} />
          <Route path="main-categories/add" element={<AddMainCategoryPage />} />
          <Route path="main-categories/edit/:id" element={<AddMainCategoryPage />} />

          <Route path="sub-categories" element={<SubCategoryPage />} />
          <Route path="sub-categories/add" element={<AddSubCategoryPage />} />
          <Route path="sub-categories/edit/:id" element={<AddSubCategoryPage />} />

          <Route path="variants" element={<VariantManagePage />} />
          <Route path="variants/add" element={<AddVariantPage />} />
          <Route path="variants/edit/:id" element={<EditVariantPage />} />

          <Route path="products-expiry" element={<ProductExpiryPage />} />

          <Route path="offers" element={<OfferManagePage />} />
          <Route path="offers/add" element={<AddOfferPage />} />
          <Route path="offers/edit/:id" element={<EditOfferPage />} />

          <Route path="deals" element={<DealsPage />} />
          <Route path="deals/add" element={<AddDealPage />} />
          <Route path="deals/edit/:id" element={<EditDealPage />} />

          <Route path="users" element={<UserManagePage />} />
          <Route path="users/:id" element={<UserDetailsPage />} />

          <Route path="banners" element={<BannerManagePage />} />
          <Route path="banners/add" element={<AddBannerPage />} />
          <Route path="banners/edit/:id" element={<EditBannerPage />} />

          <Route path="subadmins" element={<SubadminManagePage />} />
          <Route path="subadmins/add" element={<AddSubadminPage />} />
          <Route path="subadmins/edit/:id" element={<AddSubadminPage />} />

          <Route path="affiliates" element={<AffiliatesPage />} />
          <Route path="affiliates/add" element={<AddAffiliatePage />} />
          <Route path="affiliates/inflow/:id" element={<AffiliateInflowPage />} />

          <Route path="brands" element={<BrandsPage />} />
          <Route path="brands/add" element={<AddBrandPage />} />
          <Route path="brands/edit/:id" element={<EditBrandPage />} />

          <Route path="vendors" element={<VendorManagePage />} />
          <Route path="vendors/add" element={<AddVendorPage />} />
          <Route path="vendors/edit/:id" element={<EditVendorPage />} />
          <Route path="vendors/:id" element={<VendorDetailsPage />} />

          <Route path="notifications" element={<NotificationListPage />} />
          <Route path="notifications/new" element={<NotificationFormPage />} />
          <Route path="notifications/:id" element={<NotificationDetailsPage />} />

          <Route path="support" element={<SupportManagePage />} />
          <Route path="support/new" element={<SupportCreatePage />} />
          <Route path="support/create" element={<SupportCreatePage />} />

          <Route path="products" element={<ProductListPage />} />
          <Route path="products/add" element={<AddProductPage />} />
          <Route path="products/edit/:id" element={<EditProductPage />} />
          <Route path="products/:id" element={<ProductDetailsPage />} />

          <Route path="orders" element={<OrderListPage />} />
          <Route path="orders/:id" element={<OrderDetailsPage />} />
          <Route path="commissions" element={<CommissionManagePage />} />

          <Route path="audit-logs" element={<AuditLogPage />} />
          <Route path="audit-logs/:id" element={<AuditLogDetailsPage />} />

          <Route path="coupons" element={<CouponPage />} />
          <Route path="coupons/add" element={<AddCouponPage />} />
          <Route path="coupons/edit/:id" element={<EditCouponPage />} />

          <Route path="returns" element={<ReturnListPage />} />
          <Route path="returns/:id" element={<ReturnViewPage />} />
          <Route path="return-options" element={<ReturnOptionsPage />} />

          <Route path="reviews" element={<AdminReviewPage />} />
          <Route path="reviews/:id" element={<ReviewDetailsPage />} />

          <Route path="payouts" element={<PaymentListPage />} />
          <Route path="payouts/:id" element={<PaymentDetailsPage />} />

          <Route path="rewards" element={<RewardManagePage />} />
          <Route path="rewards/add" element={<AddRewardPage />} />
          <Route path="rewards/edit/:id" element={<EditRewardPage />} />

          <Route path="coin-rewards" element={<CoinSettingsPage />} />

          <Route path="referrals" element={<ReferralDashboardPage />} />
          <Route path="referrals/settings" element={<ReferralSettingsPage />} />

          <Route path="refunds" element={<RefundManagePage />} />
          <Route path="refunds/:id" element={<RefundDetailPage />} />

          <Route path="cms/pages" element={<CMSPagesPage />} />
          <Route path="cms/pages/add" element={<EditCMSPage />} />
          <Route path="cms/pages/edit/:id" element={<EditCMSPage />} />
          <Route path="cms/faqs" element={<CMSFaqsPage />} />
          <Route path="cms/faqs/add" element={<AddEditFaqPage />} />
          <Route path="cms/faqs/edit/:id" element={<AddEditFaqPage />} />

          <Route path="testimonials" element={<TestimonialPage />} />
          <Route path="testimonials/add" element={<AddTestimonialPage />} />
          <Route path="testimonials/edit/:id" element={<EditTestimonialPage />} />

          <Route path="settings" element={<SettingsPage />} />

          <Route path="*" element={<AdminNotFound />} />
        </Route>
      </Route>
    </Routes>
  )
}
