import { FileText, ExternalLink, ImageIcon, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { VendorProfile } from '../../api/profile.api'

interface ProfileDocumentVaultProps {
  vendor: VendorProfile
}

export default function ProfileDocumentVault({ vendor }: ProfileDocumentVaultProps) {
  const documents = [
    { label: 'Business Logo', value: vendor.businessLogo, icon: ImageIcon },
    { label: 'ID Proof', value: vendor.idProof, icon: FileText },
    { label: 'GST Certificate', value: vendor.gstCertificate, icon: FileText },
    { label: 'Trade License', value: vendor.tradeLicense, icon: FileText },
    { label: 'Bank Passbook/Cheque', value: vendor.bankPassbook, icon: FileText },
    { label: 'PAN Card', value: vendor.panCard, icon: FileText },
  ].filter((doc) => doc.value)

  if (documents.length === 0 && !vendor.rejectionReason) return null

  return (
    <div className="px-8 lg:px-12 pb-10 space-y-8">
      {documents.length > 0 && (
        <>
          <div className="flex items-center gap-4 border-t border-gray-50 pt-8">
            <FileText size={20} className="text-gray-300" />
            <h3 className="font-black text-gray-400 text-xs uppercase tracking-[0.2em]">
              Document Vault
            </h3>
            <div className="h-px bg-gray-50 flex-1" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6 pt-4">
            {documents.map((doc, idx) => {
              const Icon = doc.icon
              const isImage =
                typeof doc.value === 'string' &&
                (doc.value.match(/\.(jpeg|jpg|gif|png)$/) || doc.value.includes('cloudinary'))

              return (
                <div
                  key={idx}
                  className="group bg-white rounded-[1.5rem] border border-gray-100 p-4 flex flex-col gap-4 hover:border-gray-900/10 transition-all duration-300"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5 truncate">
                      <Icon size={16} className="text-gray-400 shrink-0" />
                      <h4 className="font-black text-gray-400 text-[10px] uppercase tracking-wider truncate">
                        {doc.label}
                      </h4>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 rounded-xl text-gray-300 hover:text-indigo-600 transition-colors"
                      onClick={() => window.open(doc.value as string, '_blank')}
                    >
                      <ExternalLink size={14} />
                    </Button>
                  </div>

                  <div className="aspect-[4/5] bg-gray-50 rounded-2xl overflow-hidden flex items-center justify-center relative group-hover:bg-white group-hover:border-gray-100 transition-all duration-300 border border-transparent">
                    {isImage ? (
                      <img
                        src={doc.value as string}
                        alt={doc.label}
                        className="w-full h-full object-contain p-2 mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-gray-200">
                        <FileText size={32} strokeWidth={1.5} />
                        <span className="text-[10px] font-black uppercase tracking-[0.1em] opacity-30">
                          Secure Document
                        </span>
                      </div>
                    )}
                    <div
                      className="absolute inset-0 bg-gray-900/0 group-hover:bg-gray-900/5 transition-all cursor-pointer"
                      onClick={() => window.open(doc.value as string, '_blank')}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </>
      )}

      {vendor.rejectionReason && (
        <div className="mt-8 p-6 bg-red-50 rounded-[2rem] border border-red-100 flex items-start gap-4">
          <div className="p-3 bg-red-100 text-red-600 rounded-2xl shrink-0">
            <AlertCircle size={24} />
          </div>
          <div className="space-y-1">
            <p className="text-xs font-black text-red-600 uppercase tracking-widest">
              Reviewer Notes
            </p>
            <p className="text-red-900 font-bold text-sm leading-relaxed">
              {vendor.rejectionReason}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
