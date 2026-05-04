import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

import ReportsFilters from '../ReportDetailsPage/ReportsFilters'
import ReportsKPIs from '../ReportDetailsPage/ReportsKPIs'

// Specific Charts & Tables
import SalesTrendChart from '../ReportDetailsPage/SalesTrendChart'
import OrdersVsRevenueChart from '../ReportDetailsPage/OrdersVsRevenueChart'
import UserGrowthChart from '../ReportDetailsPage/UserGrowthChart'
import OrderStatusChart from '../ReportDetailsPage/OrderStatusChart'
import RevenueByCategoryChart from '../ReportDetailsPage/RevenueByCategoryChart'
import TopProductsTable from '../ReportDetailsPage/TopProductsTable'
import TopVendorsTable from '../ReportDetailsPage/TopVendorsTable'
import CouponsImpactTable from '../ReportDetailsPage/CouponsImpactTable'
import type { FilterState } from '../ReportDetailsPage/ReportsFilters'
import {
  getSalesReport,
  getOrdersReport,
  getUsersReport,
  getProductsReport,
  getVendorsReport,
  getCouponsReport,
} from '@/admin/features/reports/api/reports.api'

export default function ReportDetailsPage() {
  const { reportId } = useParams<{ reportId: string }>()
  const navigate = useNavigate()
  const [reportData, setReportData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  const [filters, setFilters] = useState<FilterState>({
    startDate: '',
    endDate: '',
    vendor: 'all',
    status: 'all',
  })

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        let data
        switch (reportId) {
          case 'sales':
            data = await getSalesReport(filters.startDate, filters.endDate)
            break
          case 'orders':
            data = await getOrdersReport(filters.startDate, filters.endDate)
            break
          case 'users':
            data = await getUsersReport(filters.startDate, filters.endDate)
            break
          case 'products':
            data = await getProductsReport(filters.startDate, filters.endDate)
            break
          case 'vendors':
            data = await getVendorsReport(filters.startDate, filters.endDate)
            break
          case 'coupons':
            data = await getCouponsReport(filters.startDate, filters.endDate)
            break
        }
        setReportData(data)
      } catch (error) {
        console.error('Failed to fetch report data:', error)
      } finally {
        setLoading(false)
      }
    }

    if (reportId) fetchData()
  }, [reportId, filters])

  const getReportDetails = () => {
    if (loading) return { title: 'Loading...', content: <div className="p-8 text-center">Loading...</div> }
    if (!reportData) return { title: 'No Data', content: <div className="p-8 text-center">No data available for this period.</div> }

    switch (reportId) {
      case 'sales':
        return {
          title: 'Sales & Revenue Report',
          content: (
            <div className="space-y-6">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <SalesTrendChart data={reportData.trend} />
                <OrdersVsRevenueChart data={reportData.trend} />
              </div>
              <div className="grid grid-cols-1">
                <RevenueByCategoryChart data={reportData.categoryRevenue} />
              </div>
            </div>
          ),
        }
      case 'orders':
        return {
          title: 'Order Status Report',
          content: (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <OrderStatusChart data={reportData.statusStats} />
            </div>
          ),
        }
      case 'users':
        return {
          title: 'User Growth Report',
          content: (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <UserGrowthChart data={reportData.growth} />
            </div>
          ),
        }
      case 'products':
        return {
          title: 'Product Performance Report',
          content: (
            <div className="grid grid-cols-1">
              <TopProductsTable products={reportData.topProducts} />
            </div>
          ),
        }
      case 'vendors':
        return {
          title: 'Vendor Analytics Report',
          content: (
            <div className="grid grid-cols-1">
              <TopVendorsTable vendors={reportData.topVendors} />
            </div>
          ),
        }
      case 'coupons':
        return {
          title: 'Coupons Impact Report',
          content: (
            <div className="grid grid-cols-1">
              <CouponsImpactTable coupons={reportData.coupons} />
            </div>
          ),
        }
      default:
        return {
          title: 'Unknown Report',
          content: <div className="p-8 text-center text-gray-500">Report not found.</div>,
        }
    }
  }

  const { title, content } = getReportDetails()

  return (
    <div className="space-y-8 pb-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-6">
        <div>
          <Button
            onClick={() => navigate('/admin/reports')}
            variant="ghost"
            className="mb-4 text-gray-500 hover:text-gray-900 px-0 hover:bg-transparent"
          >
            <ArrowLeft size={16} className="mr-2" />
            Back to Reports
          </Button>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-1">{title}</h1>
          <p className="text-gray-500 font-medium">Detailed analytics and data exports.</p>
        </div>

        {/* Global Filters & Export */}
        <ReportsFilters filters={filters} onFilterChange={setFilters} reportData={reportData} />
      </div>

      {/* KPI Cards (Always visible) */}
      <ReportsKPIs reportId={reportId} reportData={reportData} />

      {/* Dynamic Report Content */}
      <div className="mt-8">{content}</div>
    </div>
  )
}
