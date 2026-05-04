import { Check, Truck, Package, ShoppingBag, Clock } from 'lucide-react'

interface TimelineStep {
  label: string
  date: string
  status: 'completed' | 'current' | 'upcoming'
  icon: typeof Check
}

export default function OrderTimeline() {
  const steps: TimelineStep[] = [
    {
      label: 'Order Placed',
      date: 'Mar 12, 2024, 10:30 AM',
      status: 'completed',
      icon: ShoppingBag,
    },
    { label: 'Processing', date: 'Mar 12, 2024, 02:45 PM', status: 'completed', icon: Clock },
    { label: 'Shipped', date: 'Mar 13, 2024, 09:15 AM', status: 'current', icon: Truck },
    { label: 'Delivered', date: 'Estimated: Mar 15, 2024', status: 'upcoming', icon: Package },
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
