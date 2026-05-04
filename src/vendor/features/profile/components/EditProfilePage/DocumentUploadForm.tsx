import { useFormContext, Controller } from 'react-hook-form'
import { FileText, Image as ImageIcon } from 'lucide-react'
import { Label } from '@/components/ui/label'
import ImageUpload from '@/vendor/components/shared/ImageUpload'
import type { VendorProfileValues } from '../../schemas/profile.schema'

export default function DocumentUploadForm() {
  const { control } = useFormContext<VendorProfileValues>()

  return (
    <section className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-8">
      <div className="flex items-center gap-3 text-gray-900">
        <div className="p-2.5 bg-gray-50 rounded-xl">
          <FileText size={20} />
        </div>
        <h3 className="text-xl font-bold">Document Vault</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        <div className="space-y-3">
          <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
            <ImageIcon size={14} /> Business Logo
          </Label>
          <Controller
            name="businessLogo"
            control={control}
            render={({ field }) => (
              <ImageUpload
                value={field.value}
                onChange={field.onChange}
                onRemove={() => field.onChange(null)}
                label="Business Logo"
                description="SVG, PNG, JPG (max. 2MB)"
              />
            )}
          />
        </div>

        <div className="space-y-3">
          <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
            <FileText size={14} /> ID Proof
          </Label>
          <Controller
            name="idProof"
            control={control}
            render={({ field }) => (
              <ImageUpload
                value={field.value}
                onChange={field.onChange}
                onRemove={() => field.onChange(null)}
                label="ID Proof"
                accept=".pdf,image/*"
                description="Aadhar, PAN or Passport"
              />
            )}
          />
        </div>

        <div className="space-y-3">
          <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
            <FileText size={14} /> GST Certificate
          </Label>
          <Controller
            name="gstCertificate"
            control={control}
            render={({ field }) => (
              <ImageUpload
                value={field.value}
                onChange={field.onChange}
                onRemove={() => field.onChange(null)}
                label="GST Cert"
                accept=".pdf,image/*"
              />
            )}
          />
        </div>

        <div className="space-y-3">
          <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
            <FileText size={14} /> Bank passbook
          </Label>
          <Controller
            name="bankPassbook"
            control={control}
            render={({ field }) => (
              <ImageUpload
                value={field.value}
                onChange={field.onChange}
                onRemove={() => field.onChange(null)}
                label="Bank Proof"
                accept=".pdf,image/*"
              />
            )}
          />
        </div>

        <div className="space-y-3">
          <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
            <FileText size={14} /> Trade License
          </Label>
          <Controller
            name="tradeLicense"
            control={control}
            render={({ field }) => (
              <ImageUpload
                value={field.value}
                onChange={field.onChange}
                onRemove={() => field.onChange(null)}
                label="Trade License"
                accept=".pdf,image/*"
              />
            )}
          />
        </div>

        <div className="space-y-3">
          <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
            <FileText size={14} /> PAN Card
          </Label>
          <Controller
            name="panCard"
            control={control}
            render={({ field }) => (
              <ImageUpload
                value={field.value}
                onChange={field.onChange}
                onRemove={() => field.onChange(null)}
                label="PAN Card"
                accept=".pdf,image/*"
              />
            )}
          />
        </div>
      </div>
    </section>
  )
}
