import { Star } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

interface StatusSectionProps {
  isActive: boolean
  onIsActiveChange: (isActive: boolean) => void
}

export function StatusSection({ isActive, onIsActiveChange }: StatusSectionProps) {
  return (
    <div className="space-y-6">
      <Card className="bg-gray-900 border-none shadow-xl rounded-2xl overflow-hidden ring-1 ring-white/10">
        <CardContent className="p-8">
          <h3 className="text-white text-lg font-bold mb-2">Display Status</h3>
          <p className="text-gray-400 text-xs mb-6 font-medium leading-relaxed">
            Control the visibility of this brand across your storefront and administration panels.
          </p>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onIsActiveChange(true)}
              className={`p-3 rounded-xl text-center transition-all border font-bold text-xs ${
                isActive
                  ? 'bg-white text-gray-900 border-white'
                  : 'bg-gray-800 text-gray-400 border-gray-700 hover:bg-gray-700'
              }`}
            >
              Active
            </button>
            <button
              type="button"
              onClick={() => onIsActiveChange(false)}
              className={`p-3 rounded-xl text-center transition-all border font-bold text-xs ${
                !isActive
                  ? 'bg-white text-gray-900 border-white'
                  : 'bg-gray-800 text-gray-400 border-gray-700 hover:bg-gray-700'
              }`}
            >
              Inactive
            </button>
          </div>
        </CardContent>
      </Card>

      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
            <Star size={16} className="text-green-600" />
          </div>
          <h4 className="font-bold text-gray-900 text-sm">Best Practices</h4>
        </div>
        <ul className="space-y-3">
          {[
            'Use high-resolution transparent PNGs',
            'Ensuring brand name is spelled correctly',
            'Linking to specific categories for SEO',
          ].map((tip, i) => (
            <li
              key={i}
              className="flex gap-2 items-start text-[11px] text-gray-500 font-medium leading-tight"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gray-300 mt-1.5 shrink-0" />
              {tip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
