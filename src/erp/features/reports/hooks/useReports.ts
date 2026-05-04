import { useMutation } from '@tanstack/react-query'
import { reportsApi, type ReportConfig, type ReportData } from '../api/reports.api'

export function useGenerateReport() {
  return useMutation<ReportData, Error, ReportConfig>({
    mutationFn: (config: ReportConfig) => reportsApi.generateReport(config),
  })
}
