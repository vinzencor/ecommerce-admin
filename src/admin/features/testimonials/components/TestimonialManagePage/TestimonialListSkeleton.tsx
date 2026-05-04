import TableSkeleton, { type SkeletonColumn } from '@/admin/components/shared/TableSkeleton'

export default function TestimonialListSkeleton() {
  const testimonialColumns: SkeletonColumn[] = [
    { label: 'SL', type: 'number', headClassName: 'w-16 pl-6' },
    { label: 'Author', type: 'text' },
    { label: 'Message', type: 'text' },
    { label: 'Rating', type: 'number', headClassName: 'text-center', cellClassName: 'text-center' },
    { label: 'Status', type: 'badge' },
    { label: 'Date', type: 'text' },
    { label: 'Action', type: 'action', headClassName: 'w-16 pr-6' },
  ]

  return <TableSkeleton columns={testimonialColumns} rows={8} />
}
