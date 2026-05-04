import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Controller } from 'react-hook-form'
import type { UseFormRegister, FieldErrors, Control } from 'react-hook-form'
import type { VendorFormValues } from '../../schemas/vendor.schema'
import ImageUpload from '@/admin/components/shared/ImageUpload'

interface DocumentsBankStepProps {
  register: UseFormRegister<VendorFormValues>
  errors: FieldErrors<VendorFormValues>
  control: Control<VendorFormValues>
  existingBusinessLogo?: string
  existingIdProof?: string
  existingPan?: string
}

export default function DocumentsBankStep({
  register,
  errors,
  control,
  existingBusinessLogo,
  existingIdProof,
  existingPan,
}: DocumentsBankStepProps) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      {/* Document Uploads */}
      <div className="space-y-4">
        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
          KYC Documents
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Business Logo
            </Label>
            <Controller
              name="BusinessLogo"
              control={control}
              render={({ field }) => (
                <ImageUpload
                  value={field.value || existingBusinessLogo}
                  onChange={(file) => field.onChange(file)}
                  onRemove={() => field.onChange(null)}
                  label="Business Logo"
                />
              )}
            />
            {errors.BusinessLogo && (
              <p className="text-red-500 text-[10px] font-bold uppercase">
                {errors.BusinessLogo.message as string}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
              ID Proof
            </Label>
            <Controller
              name="IdProof"
              control={control}
              render={({ field }) => (
                <ImageUpload
                  value={field.value || existingIdProof}
                  onChange={(file) => field.onChange(file)}
                  onRemove={() => field.onChange(null)}
                  label="ID Proof"
                  accept="image/*,.pdf"
                />
              )}
            />
            {errors.IdProof && (
              <p className="text-red-500 text-[10px] font-bold uppercase">
                {errors.IdProof.message as string}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
              PAN Card
            </Label>
            <Controller
              name="pancard"
              control={control}
              render={({ field }) => (
                <ImageUpload
                  value={field.value || existingPan}
                  onChange={(file) => field.onChange(file)}
                  onRemove={() => field.onChange(null)}
                  label="PAN Card"
                  accept="image/*,.pdf"
                />
              )}
            />
            {errors.pancard && (
              <p className="text-red-500 text-[10px] font-bold uppercase">
                {errors.pancard.message as string}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bank Details */}
      <div className="space-y-6 pt-4">
        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
          Bank Account Details
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Bank Name
            </Label>
            <Input
              {...register('bankname')}
              placeholder="e.g. State Bank of India"
              className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
            />
            {errors.bankname && (
              <p className="text-red-500 text-[10px] font-bold uppercase">
                {errors.bankname.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
              IFSC Code
            </Label>
            <Input
              {...register('bankifscode')}
              placeholder="e.g. SBIN0001234"
              className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
            />
            {errors.bankifscode && (
              <p className="text-red-500 text-[10px] font-bold uppercase">
                {errors.bankifscode.message}
              </p>
            )}
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Account Number
            </Label>
            <Input
              {...register('bankaccountnumber')}
              placeholder="e.g. 1234567890"
              className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
            />
            {errors.bankaccountnumber && (
              <p className="text-red-500 text-[10px] font-bold uppercase">
                {errors.bankaccountnumber.message}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
