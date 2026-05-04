import { useFormContext } from 'react-hook-form'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { SettingsValues, CommunicationSettingsValues } from '../../schemas/settings.schema'

export default function CommunicationConfig() {
  const { register, watch, setValue } = useFormContext<SettingsValues>()

  const emailProvider = watch('communication.emailProvider')

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      {/* Email Config */}
      <div className="space-y-6">
        <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">
          Email Services
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Provider
            </Label>
            <Select
              value={emailProvider}
              onValueChange={(val: CommunicationSettingsValues['emailProvider']) =>
                setValue('communication.emailProvider', val)
              }
            >
              <SelectTrigger className="h-12 rounded-xl border-gray-100 bg-gray-50/50">
                <SelectValue placeholder="Select Provider" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="smtp">SMTP (Custom)</SelectItem>
                <SelectItem value="ses">AWS SES</SelectItem>
                <SelectItem value="sendgrid">SendGrid</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-50">
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
                SMTP Host
              </Label>
              <Input
                {...register('communication.smtpHost')}
                className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
                SMTP Port
              </Label>
              <Input
                {...register('communication.smtpPort')}
                className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
                SMTP User
              </Label>
              <Input
                {...register('communication.smtpUser')}
                className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
                SMTP Password
              </Label>
              <Input
                {...register('communication.smtpPass')}
                type="password"
                className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      {/* SMS Config (Twilio) */}
      <div className="space-y-6 pt-6 border-t border-gray-100">
        <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">
          SMS Gateway (Twilio)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Twilio Account SID
            </Label>
            <Input
              {...register('communication.twilioSid')}
              className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Auth Token
            </Label>
            <Input
              {...register('communication.twilioAuthToken')}
              type="password"
              className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Twilio Phone Number
            </Label>
            <Input
              {...register('communication.twilioPhoneNumber')}
              className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
