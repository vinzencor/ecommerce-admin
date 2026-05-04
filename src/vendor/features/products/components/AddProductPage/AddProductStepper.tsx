import type { LucideIcon } from 'lucide-react'
import { Check } from 'lucide-react'

interface Step {
  id: string
  title: string
  icon: LucideIcon
}

interface AddProductStepperProps {
  steps: Step[]
  currentStep: number
  onStepClick: (index: number) => void
}

export default function AddProductStepper({
  steps,
  currentStep,
  onStepClick,
}: AddProductStepperProps) {
  return (
    <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between px-4 md:px-12 relative">
        {/* Progress Line */}
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 z-0 hidden md:block" />
        <div
          className="absolute top-1/2 left-0 h-0.5 bg-gray-900 -translate-y-1/2 z-0 transition-all duration-500 hidden md:block"
          style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
        />

        {steps.map((step, idx) => {
          const Icon = step.icon
          const isActive = currentStep === idx
          const isCompleted = currentStep > idx

          return (
            <div key={step.id} className="relative z-10 flex flex-col items-center gap-2">
              <button
                onClick={() => onStepClick(idx)}
                className={`
                  w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500
                  ${
                    isActive
                      ? 'bg-gray-900 text-white shadow-xl scale-110'
                      : isCompleted
                        ? 'bg-gray-900 text-white'
                        : 'bg-white border-2 border-gray-100 text-gray-400'
                  }
                `}
              >
                {isCompleted ? <Check size={20} /> : <Icon size={20} />}
              </button>
              <span
                className={`text-[10px] font-black uppercase tracking-widest hidden md:block ${isActive ? 'text-gray-900' : 'text-gray-400'}`}
              >
                {step.title}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
