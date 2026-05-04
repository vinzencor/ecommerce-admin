import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { cn } from '@/lib/utils'

type ColumnType = 'text' | 'image' | 'badge' | 'toggle' | 'action' | 'number'

export interface SkeletonColumn {
  /** Column header label */
  label: string
  /** Type determines which skeleton shape is rendered */
  type?: ColumnType
  /** Extra className on the TableHead */
  headClassName?: string
  /** Extra className on the TableCell */
  cellClassName?: string
}

interface TableSkeletonProps {
  /** Column definitions */
  columns: SkeletonColumn[]
  /** How many skeleton rows to render */
  rows?: number
  /** Extra className on the wrapper div */
  className?: string
}

const skeletonMap: Record<ColumnType, React.ReactNode> = {
  number: <div className="h-4 w-6 bg-gray-100 rounded animate-pulse" />,
  image: <div className="w-12 h-12 rounded-xl bg-gray-100 animate-pulse" />,
  text: <div className="h-4 w-36 bg-gray-100 rounded animate-pulse" />,
  badge: <div className="h-5 w-20 bg-gray-100 rounded-full animate-pulse" />,
  toggle: (
    <div className="flex items-center gap-2">
      <div className="h-5 w-10 bg-gray-100 rounded-full animate-pulse" />
      <div className="h-3 w-12 bg-gray-100 rounded animate-pulse" />
    </div>
  ),
  action: <div className="h-9 w-9 bg-gray-100 rounded-xl animate-pulse ml-auto" />,
}

export default function TableSkeleton({ columns, rows = 6, className }: TableSkeletonProps) {
  return (
    <div
      className={cn(
        'bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden',
        className
      )}
    >
      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="border-gray-100 hover:bg-transparent">
            {columns.map((col, i) => (
              <TableHead key={i} className={cn('font-bold text-gray-700 h-14', col.headClassName)}>
                {col.label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: rows }).map((_, rowIdx) => (
            <TableRow key={rowIdx} className="border-gray-50">
              {columns.map((col, colIdx) => (
                <TableCell key={colIdx} className={cn('py-4', col.cellClassName)}>
                  {skeletonMap[col.type ?? 'text']}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
