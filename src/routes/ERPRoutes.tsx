import { Navigate, Route, Routes } from 'react-router-dom'

import ERPLayout from '../erp/components/layout/ERPLayout'
import FinancePage from '../erp/features/finance/pages/FinancePage'
import LedgerPage from '../erp/features/ledger/pages/LedgerPage'
import ExpensePage from '../erp/features/expenses/pages/ExpensePage'
import ReportsPage from '../erp/features/reports/pages/ReportsPage'
import CommissionsPage from '../erp/features/commissions/pages/CommissionsPage'
import OrdersPage from '../erp/features/orders/pages/OrdersPage'
import ERPOrderDetailsPage from '../erp/features/orders/pages/OrderDetailsPage'
import WalletsDashboard from '../erp/features/wallets/pages/WalletsDashboard'
import VendorLedgerPage from '../erp/features/wallets/pages/VendorLedgerPage'
import RefundsDashboard from '../erp/features/refunds/pages/RefundsDashboard'

export default function ERPRoutes() {
  return (
    <Routes>
      <Route element={<ERPLayout />}>
        <Route index element={<Navigate to="finance" replace />} />
        <Route path="finance" element={<FinancePage />} />
        <Route path="ledger" element={<LedgerPage />} />
        <Route path="expenses" element={<ExpensePage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="commissions" element={<CommissionsPage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="orders/:id" element={<ERPOrderDetailsPage />} />
        <Route path="wallets" element={<WalletsDashboard />} />
        <Route path="wallets/:vendorId" element={<VendorLedgerPage />} />
        <Route path="refunds" element={<RefundsDashboard />} />
      </Route>
    </Routes>
  )
}
