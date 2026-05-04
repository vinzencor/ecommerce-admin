import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Card } from '@/components/ui/card'
import { type ReportData } from '../api/reports.api'

interface ReportPreviewTableProps {
  data: ReportData | null
}

export default function ReportPreviewTable({ data }: ReportPreviewTableProps) {
  if (!data) return null

  return (
    <Card className="rounded-3xl border-slate-100 bg-white shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
        <div>
          <h3 className="text-lg font-black text-slate-900 tracking-tight">Data Preview</h3>
          <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">
            {data.config.type.replace('_', ' ')} &middot; {data.config.format}
          </p>
        </div>
        <div className="text-xs font-bold text-slate-400 bg-white px-3 py-1.5 rounded-full shadow-sm border border-slate-100">
          Generated: {new Date(data.generatedAt).toLocaleTimeString()}
        </div>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-slate-50/30">
            <TableRow className="border-slate-100 hover:bg-transparent">
              {data.columns.map((col, i) => (
                <TableHead
                  key={i}
                  className={`font-black text-slate-400 uppercase tracking-widest text-[10px] py-6 px-6 ${
                    i === data.columns.length - 1 ? 'text-right' : ''
                  }`}
                >
                  {col.replace('_', ' ')}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.rows.map((row, rowIndex) => (
              <TableRow
                key={rowIndex}
                className="group border-slate-50 hover:bg-slate-50/50 transition-colors"
              >
                {data.columns.map((col, colIndex) => {
                  const isLast = colIndex === data.columns.length - 1
                  const value = row[col]
                  const isPositive = typeof value === 'string' && value.startsWith('+')
                  const isNegative = typeof value === 'string' && value.startsWith('-')

                  return (
                    <TableCell
                      key={colIndex}
                      className={`py-5 px-6 text-sm font-bold ${
                        isLast ? 'text-right' : 'text-slate-600'
                      } ${isPositive ? 'text-emerald-600' : ''} ${isNegative ? 'text-rose-600' : ''}`}
                    >
                      {value}
                    </TableCell>
                  )
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  )
}
