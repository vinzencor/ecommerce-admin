import { useFormContext } from 'react-hook-form'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { SettingsValues } from '../../schemas/settings.schema'

export default function LocalizationSettings() {
  const { watch, setValue } = useFormContext<SettingsValues>()

  const currency = watch('localization.defaultCurrency')
  const dateFormat = watch('localization.dateFormat')
  const language = watch('localization.defaultLanguage')

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Currency Settings */}
        <div className="space-y-4 p-6 rounded-3xl bg-gray-50/50 border border-gray-100">
          <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">
            Financial Displays
          </h3>
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Default Currency
            </Label>
            <Select
              value={currency}
              onValueChange={(val) => {
                setValue('localization.defaultCurrency', val)
                setValue(
                  'localization.currencySymbol',
                  val === 'INR' ? '₹' : val === 'USD' ? '$' : '€'
                )
              }}
            >
              <SelectTrigger className="h-12 rounded-xl border-gray-100 bg-white">
                <SelectValue placeholder="Select Currency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="INR">Indian Rupee (INR)</SelectItem>
                <SelectItem value="USD">US Dollar (USD)</SelectItem>
                <SelectItem value="EUR">Euro (EUR)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Date & Time */}
        <div className="space-y-4 p-6 rounded-3xl bg-gray-50/50 border border-gray-100">
          <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">
            Date Formatting
          </h3>
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Display Format
            </Label>
            <Select
              value={dateFormat}
              onValueChange={(val) => setValue('localization.dateFormat', val)}
            >
              <SelectTrigger className="h-12 rounded-xl border-gray-100 bg-white">
                <SelectValue placeholder="Select Format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="DD/MM/YYYY">DD/MM/YYYY (Standard)</SelectItem>
                <SelectItem value="MM/DD/YYYY">MM/DD/YYYY (US)</SelectItem>
                <SelectItem value="YYYY-MM-DD">YYYY-MM-DD (ISO)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Language */}
        <div className="space-y-4 p-6 rounded-3xl bg-gray-50/50 border border-gray-100">
          <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">
            System Language
          </h3>
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Default Language
            </Label>
            <Select
              value={language}
              onValueChange={(val) => setValue('localization.defaultLanguage', val)}
            >
              <SelectTrigger className="h-12 rounded-xl border-gray-100 bg-white">
                <SelectValue placeholder="Select Language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="English">English</SelectItem>
                <SelectItem value="Hindi">Hindi</SelectItem>
                <SelectItem value="Spanish">Spanish</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  )
}
