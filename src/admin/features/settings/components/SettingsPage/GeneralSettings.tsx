import { useFormContext } from 'react-hook-form'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import type { SettingsValues } from '../../schemas/settings.schema'

export default function GeneralSettings() {
  const {
    register,
    formState: { errors },
  } = useFormContext<SettingsValues>()

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      {/* Site Info */}
      <div className="space-y-6">
        <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">
          Basic Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Site Name
            </Label>
            <Input
              {...register('general.siteName')}
              className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
            />
            {errors.general?.siteName && (
              <p className="text-red-500 text-[10px] font-bold uppercase">
                {errors.general.siteName.message}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Contact Email
            </Label>
            <Input
              {...register('general.contactEmail')}
              className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
            />
            {errors.general?.contactEmail && (
              <p className="text-red-500 text-[10px] font-bold uppercase">
                {errors.general.contactEmail.message}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Contact Phone
            </Label>
            <Input
              {...register('general.contactPhone')}
              className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
            />
            {errors.general?.contactPhone && (
              <p className="text-red-500 text-[10px] font-bold uppercase">
                {errors.general.contactPhone.message}
              </p>
            )}
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Site Description
            </Label>
            <Textarea
              {...register('general.siteDescription')}
              className="min-h-[100px] rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all resize-none"
            />
            {errors.general?.siteDescription && (
              <p className="text-red-500 text-[10px] font-bold uppercase">
                {errors.general.siteDescription.message}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* SEO Settings */}
      <div className="space-y-6 pt-6 border-t border-gray-100">
        <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">
          SEO Configurations
        </h3>
        <div className="grid grid-cols-1 gap-6">
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Meta Title
            </Label>
            <Input
              {...register('general.seoTitle')}
              className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Meta Keywords
            </Label>
            <Input
              {...register('general.seoKeywords')}
              placeholder="comma separated values"
              className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Meta Description
            </Label>
            <Textarea
              {...register('general.seoDescription')}
              className="min-h-[80px] rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all resize-none"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
