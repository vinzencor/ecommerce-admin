import { useFormContext, Controller } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import ImageUpload from '@/admin/components/shared/ImageUpload'
import type { BannerFormValues } from '../../schemas/banner.schema'

export default function BannerDetailsSection() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<BannerFormValues>()

  const formatForInput = (isoString: string) => {
    if (!isoString) return ''
    try {
      const date = new Date(isoString)
      const tzOffset = date.getTimezoneOffset() * 60000
      return new Date(date.getTime() - tzOffset).toISOString().slice(0, 16)
    } catch {
      return ''
    }
  }

  return (
    <>
      {/* Media */}
      <div className="space-y-8 text-center px-4 md:px-0">
        <Card className="rounded-3xl border-0 shadow-[0_20px_50px_rgba(0,0,0,0.04)] bg-white/80 backdrop-blur-xl overflow-hidden">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Media</CardTitle>
            <CardDescription>Upload banner image</CardDescription>
          </CardHeader>
          <CardContent>
            <Controller
              name="image"
              control={control}
              render={({ field }) => (
                <ImageUpload
                  value={field.value}
                  onChange={(file) => field.onChange(file)}
                  onRemove={() => field.onChange(null)}
                />
              )}
            />
          </CardContent>
        </Card>
      </div>

      {/* Details */}
      <Card className="p-8 rounded-3xl border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] bg-white/80 backdrop-blur-xl">
        <h3 className="font-bold text-gray-900 mb-6">Banner Details</h3>

        <div className="space-y-6">
          <div className="space-y-2">
            <Label className="text-sm font-bold text-gray-700 ml-1">
              Banner Title <span className="text-red-500">*</span>
            </Label>
            <Input
              placeholder="e.g. Summer Mobile Sale"
              className={`h-12 rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-medium ${
                errors.title ? 'border-red-500 ring-4 ring-red-500/10' : ''
              }`}
              {...register('title')}
            />
            {errors.title && (
              <span className="text-red-500 text-xs ml-1 font-medium">{errors.title.message}</span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-sm font-bold text-gray-700 ml-1">
                Banner Type <span className="text-red-500">*</span>
              </Label>
              <select
                className={`w-full h-12 rounded-xl border bg-gray-50/50 px-3 py-2 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-gray-900/5 transition-all ${
                  errors.type ? 'border-red-500 ring-4 ring-red-500/10' : 'border-gray-200'
                }`}
                {...register('type')}
              >
                <option value="">Select Banner Type</option>
                <option value="HOME">HOME</option>
                <option value="CATEGORY">CATEGORY</option>
                <option value="OFFER">OFFER</option>
                <option value="OTHER">OTHER</option>
              </select>
              {errors.type && (
                <span className="text-red-500 text-xs ml-1 font-medium">{errors.type.message}</span>
              )}
            </div>
            {/* Link Type */}
            <div className="space-y-2">
              <Label className="text-sm font-bold text-gray-700 ml-1">Link Type</Label>
              <select
                className="w-full h-12 rounded-xl border border-gray-200 bg-gray-50/50 px-3 font-medium focus:ring-4 focus:ring-gray-900/5 transition-all"
                {...register('linkType')}
              >
                <option value="PRODUCT">Product</option>
                <option value="CATEGORY">Category</option>
                <option value="URL">External URL</option>
              </select>
            </div>
          </div>

          {/* Link Value */}
          <div className="space-y-2">
            <Label className="text-sm font-bold text-gray-700 ml-1">
              Link Value <span className="text-red-500">*</span>
            </Label>
            <Controller
              name="linkType"
              control={control}
              render={({ field: { value: linkType } }) => (
                <Input
                  placeholder={linkType === 'URL' ? 'Enter URL' : 'Enter ID (Product/Category)'}
                  className={`h-12 rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-medium ${
                    errors.linkValue ? 'border-red-500 ring-4 ring-red-500/10' : ''
                  }`}
                  {...register('linkValue')}
                />
              )}
            />
            {errors.linkValue && (
              <span className="text-red-500 text-xs ml-1 font-medium">
                {errors.linkValue.message}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-sm font-bold text-gray-700 ml-1">
                Start Date <span className="text-red-500">*</span>
              </Label>
              <Controller
                name="startDate"
                control={control}
                render={({ field }) => (
                  <Input
                    type="datetime-local"
                    className={`h-12 rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-medium ${
                      errors.startDate ? 'border-red-500 ring-4 ring-red-500/10' : ''
                    }`}
                    value={formatForInput(field.value)}
                    onChange={(e) => {
                      const d = new Date(e.target.value)
                      field.onChange(isNaN(d.getTime()) ? '' : d.toISOString())
                    }}
                  />
                )}
              />
              {errors.startDate && (
                <span className="text-red-500 text-xs ml-1 font-medium">
                  {errors.startDate.message}
                </span>
              )}
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-bold text-gray-700 ml-1">
                End Date <span className="text-red-500">*</span>
              </Label>
              <Controller
                name="endDate"
                control={control}
                render={({ field }) => (
                  <Input
                    type="datetime-local"
                    className={`h-12 rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all font-medium ${
                      errors.endDate ? 'border-red-500 ring-4 ring-red-500/10' : ''
                    }`}
                    value={formatForInput(field.value)}
                    onChange={(e) => {
                      const d = new Date(e.target.value)
                      field.onChange(isNaN(d.getTime()) ? '' : d.toISOString())
                    }}
                  />
                )}
              />
              {errors.endDate && (
                <span className="text-red-500 text-xs ml-1 font-medium">
                  {errors.endDate.message}
                </span>
              )}
            </div>
          </div>
        </div>
      </Card>
    </>
  )
}
