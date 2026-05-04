export type ReportType = 'SALES' | 'EXPENSE' | 'PROFIT_LOSS'

export interface ReportConfig {
  type: ReportType
  startDate: string
  endDate: string
  format: 'PDF' | 'CSV' | 'EXCEL'
}

export interface ReportData {
  config: ReportConfig
  generatedAt: string
  summary: {
    label: string
    value: string | number
    trend?: number
  }[]
  columns: string[]
  rows: Record<string, string | number>[]
}

// Mock Generator
export const reportsApi = {
  generateReport: async (config: ReportConfig): Promise<ReportData> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let summary: ReportData['summary'] = []
        let columns: string[] = []
        let rows: Record<string, string | number>[] = []

        if (config.type === 'SALES') {
          summary = [
            { label: 'Total Revenue', value: '₹14,50,000', trend: 12.5 },
            { label: 'Orders Processed', value: 845, trend: 5.2 },
            { label: 'Avg Order Value', value: '₹1,715' },
          ]
          columns = ['Date', 'Category', 'Orders', 'Revenue', 'Growth']
          rows = [
            {
              Date: '2024-03-01',
              Category: 'Electronics',
              Orders: 120,
              Revenue: '₹4,50,000',
              Growth: '+5%',
            },
            {
              Date: '2024-03-02',
              Category: 'Apparel',
              Orders: 340,
              Revenue: '₹3,20,000',
              Growth: '+12%',
            },
            {
              Date: '2024-03-03',
              Category: 'Home',
              Orders: 210,
              Revenue: '₹2,10,000',
              Growth: '-2%',
            },
            {
              Date: '2024-03-04',
              Category: 'Beauty',
              Orders: 175,
              Revenue: '₹4,70,000',
              Growth: '+18%',
            },
          ]
        } else if (config.type === 'EXPENSE') {
          summary = [
            { label: 'Total Expenses', value: '₹4,20,000', trend: -4.5 },
            { label: 'Highest Category', value: 'Marketing' },
            { label: 'Transactions', value: 142 },
          ]
          columns = ['Department', 'Category', 'Amount', 'Budget_Variance']
          rows = [
            {
              Department: 'Operations',
              Category: 'Rent',
              Amount: '₹1,50,000',
              Budget_Variance: '0%',
            },
            {
              Department: 'Growth',
              Category: 'Marketing',
              Amount: '₹1,80,000',
              Budget_Variance: '+15%',
            },
            { Department: 'HR', Category: 'Salaries', Amount: '₹60,000', Budget_Variance: '-5%' },
            { Department: 'IT', Category: 'Software', Amount: '₹30,000', Budget_Variance: '-12%' },
          ]
        } else if (config.type === 'PROFIT_LOSS') {
          summary = [
            { label: 'Gross Profit', value: '₹10,30,000', trend: 15.2 },
            { label: 'Net Margin', value: '71%' },
            { label: 'Operating Costs', value: '₹4,20,000' },
          ]
          columns = ['Metric', 'Amount', 'Percentage']
          rows = [
            { Metric: 'Gross Revenue', Amount: '₹14,50,000', Percentage: '100%' },
            { Metric: 'Cost of Goods Sold (COGS)', Amount: '₹4,20,000', Percentage: '28.9%' },
            { Metric: 'Gross Profit', Amount: '₹10,30,000', Percentage: '71.1%' },
            { Metric: 'Operating Expenses', Amount: '₹3,10,000', Percentage: '21.3%' },
            { Metric: 'Net Profit', Amount: '₹7,20,000', Percentage: '49.8%' },
          ]
        }

        resolve({
          config,
          generatedAt: new Date().toISOString(),
          summary,
          columns,
          rows,
        })
      }, 1500) // Simulate complex report generation time
    })
  },
}
