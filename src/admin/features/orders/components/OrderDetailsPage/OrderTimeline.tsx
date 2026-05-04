import { Check, Truck, Package, ShoppingBag, Clock } from 'lucide-react'

interface TimelineStep {
  label: string
  date: string
  status: 'completed' | 'current' | 'upcoming'
  icon: typeof Check
}

interface OrderTimelineProps {
  status: string
  createdAt: string
}

export default function OrderTimeline({ status, createdAt }: OrderTimelineProps) {
  const formatDateTime = (dateStr: string) => {
    if (!dateStr) return 'N/A'
    return new Date(dateStr).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const getStepStatus = (step: string): 'completed' | 'current' | 'upcoming' => {
    const statusOrder = ['PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED']
    const currentIdx = statusOrder.indexOf(status)
    const stepIdx = statusOrder.indexOf(step)

    // Normalize stepIdx if step is CONFIRMED or PROCESSING to be comparable
    // But wait, the steps in UI are PENDING, PROCESSING, SHIPPED, DELIVERED.
    // If status is CONFIRMED, it should show 'Order Placed' as completed and 'Processing' as current?
    
    let effectiveCurrentIdx = currentIdx
    if (status === 'CONFIRMED') effectiveCurrentIdx = 1.5

    // Map UI steps to statusOrder indices for comparison
    const stepMapping: Record<string, number> = {
      PENDING: 0,
      PROCESSING: 2,
      SHIPPED: 3,
      DELIVERED: 4,
    }
    const mappedStepIdx = stepMapping[step]

    if (mappedStepIdx < effectiveCurrentIdx) return 'completed'
    if (Math.abs(mappedStepIdx - effectiveCurrentIdx) < 1) return 'current'
    return 'upcoming'
  }

  const steps: TimelineStep[] = [
    {
      label: 'Order Placed',
      date: formatDateTime(createdAt),
      status: getStepStatus('PENDING'),
      icon: ShoppingBag,
    },
    {
      label: 'Processing',
      date: status === 'PROCESSING' || status === 'SHIPPED' || status === 'DELIVERED' ? 'In Progress' : 'Pending',
      status: getStepStatus('PROCESSING'),
      icon: Clock,
    },
    {
      label: 'Shipped',
      date: status === 'SHIPPED' || status === 'DELIVERED' ? 'On the way' : 'Pending',
      status: getStepStatus('SHIPPED'),
      icon: Truck,
    },
    {
      label: 'Delivered',
      date: status === 'DELIVERED' ? 'Arrived' : 'Estimated soon',
      status: getStepStatus('DELIVERED'),
      icon: Package,
    },
  ]

  return (
    <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] mb-8">
      <div className="flex items-center gap-3 text-gray-900 mb-8">
        <h2 className="font-bold text-lg">Order Timeline</h2>
      </div>

      <div className="relative">
        <div className="absolute top-5 left-6 right-6 h-0.5 bg-gray-100 -z-10 hidden md:block" />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.label}
                className="flex md:flex-col items-center gap-4 md:text-center relative"
              >
                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center border-4 border-white shadow-sm ring-2 ${
                    step.status === 'completed'
                      ? 'bg-green-600 text-white ring-green-100'
                      : step.status === 'current'
                        ? 'bg-blue-600 text-white ring-blue-100'
                        : 'bg-white text-gray-400 ring-gray-50'
                  }`}
                >
                  <Icon size={18} />
                </div>

                <div className="flex flex-col md:items-center">
                  <p
                    className={`font-bold text-sm ${
                      step.status === 'upcoming' ? 'text-gray-400' : 'text-gray-900'
                    }`}
                  >
                    {step.label}
                  </p>
                  <p className="text-[11px] font-bold text-gray-500 uppercase tracking-tighter mt-0.5">
                    {step.date}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
