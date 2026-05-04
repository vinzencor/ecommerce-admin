import { useFormContext } from 'react-hook-form'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import type { VendorSettingsValues } from '../../schemas/settings.schema'
import { Shield, Key } from 'lucide-react'

export default function AccountSettings() {
  const {
    register,
    formState: { errors },
  } = useFormContext<VendorSettingsValues>()

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="space-y-6">
        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 flex items-center">
          <Shield className="mr-2 text-blue-500" size={14} />
          Primary Account
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">
              Store Owner Email
            </Label>
            <Input
              {...register('account.email')}
              placeholder="owner@example.com"
              className="h-12 rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-bold"
            />
            {errors.account?.email && (
              <p className="text-rose-500 text-[10px] font-black uppercase tracking-widest mt-1 ml-1">
                {errors.account.email.message}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-6 pt-10 border-t border-gray-50">
        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 flex items-center">
          <Key className="mr-2 text-rose-500" size={14} />
          Security Credentials
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">
              Current Password
            </Label>
            <Input
              type="password"
              {...register('account.currentPassword')}
              placeholder="••••••••"
              className="h-12 rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-bold"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">
              New Password
            </Label>
            <Input
              type="password"
              {...register('account.newPassword')}
              placeholder="••••••••"
              className="h-12 rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-bold"
            />
            {errors.account?.newPassword && (
              <p className="text-rose-500 text-[10px] font-black uppercase tracking-widest mt-1 ml-1">
                {errors.account.newPassword.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">
              Confirm New Password
            </Label>
            <Input
              type="password"
              {...register('account.confirmPassword')}
              placeholder="••••••••"
              className="h-12 rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-bold"
            />
            {errors.account?.confirmPassword && (
              <p className="text-rose-500 text-[10px] font-black uppercase tracking-widest mt-1 ml-1">
                {errors.account.confirmPassword.message}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
