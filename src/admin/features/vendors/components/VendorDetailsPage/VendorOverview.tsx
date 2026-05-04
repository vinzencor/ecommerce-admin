import {
  Mail,
  Phone,
  MapPin,
  User,
  FileText,
  ExternalLink,
  ImageIcon,
  CreditCard,
  Landmark,
  ShieldCheck,
  AlertCircle,
  UserRoundSearch,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { Vendor } from '../../api/vendors.api'

interface VendorOverviewProps {
  vendor: Vendor
}

export default function VendorOverview({ vendor }: VendorOverviewProps) {
  const documents = [
    { label: 'Business Logo', value: vendor.businessLogo, icon: ImageIcon },
    { label: 'ID Proof', value: vendor.idProof, icon: FileText },
    { label: 'GST Certificate', value: vendor.gstCertificate, icon: FileText },
    { label: 'Trade License', value: vendor.tradeLicense, icon: FileText },
    { label: 'Bank Passbook/Cheque', value: vendor.bankPassbook, icon: FileText },
    { label: 'PAN Card', value: vendor.panCard, icon: FileText },
  ].filter((doc) => doc.value)

  const details = [
    { label: 'GST Number', value: vendor.gstNumber, icon: ShieldCheck },
    { label: 'Bank Name', value: vendor.bankName, icon: Landmark },
    { label: 'A/C Number', value: vendor.bankAccountNumber, icon: CreditCard },
    { label: 'IFSC Code', value: vendor.bankIfsCode, icon: Landmark },
    { label: 'Rejection Reason', value: vendor.rejectionReason, icon: AlertCircle },
  ].filter((d) => d.value)

  return (
    <div className="space-y-8">
      {/* Primary Overview Card */}
      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-[0_32px_84px_-20px_rgba(0,0,0,0.08)] overflow-hidden">
        {/* Top Info Bar: Shop name, Status, Owner, Contacts */}
        <div className="p-8 lg:p-12 border-b border-gray-50 flex flex-col lg:flex-row items-center lg:items-start gap-10">
          {/* Shop Profile Section */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left shrink-0">
            <div className="relative group">
              <div className="w-28 h-28 rounded-[2.5rem] bg-white border border-gray-100 flex items-center justify-center text-gray-900 mb-6 shadow-sm ring-4 ring-gray-50 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 overflow-hidden">
                {vendor.businessLogo ? (
                  <img
                    src={vendor.businessLogo}
                    alt="Logo"
                    className="w-full h-full object-cover p-2 mix-blend-multiply"
                  />
                ) : (
                  <UserRoundSearch size={48} className="text-gray-900" />
                )}
              </div>
            </div>
            <h2 className="text-3xl font-black text-gray-900 mb-2 tracking-tight">
              {vendor.storeName || vendor.BusinessName}
            </h2>
            <div className="flex flex-col items-center lg:items-start gap-3">
              <Badge
                variant="outline"
                className="text-[10px] font-black uppercase tracking-[0.2em] border-gray-200 text-gray-500 bg-gray-50/50 px-3 py-1 rounded-lg"
              >
                {vendor.category || 'Professional Vendor'}
              </Badge>
              <Badge
                variant="secondary"
                className={`
                  px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-sm
                  ${
                    vendor.status === 'APPROVED' || vendor.status === 'active'
                      ? 'bg-green-50 text-green-600 border-green-100'
                      : vendor.status === 'REJECTED' || vendor.status === 'suspended'
                        ? 'bg-red-50 text-red-600 border-red-100'
                        : 'bg-amber-50 text-amber-600 border-amber-100'
                  }
                `}
              >
                {vendor.status}
              </Badge>
            </div>
          </div>

          {/* Business & Owner Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 flex-1 w-full lg:w-auto mt-4">
            <div className="space-y-2 group">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                Store Owner
              </p>
              <div className="flex items-center gap-3 text-gray-900 font-bold text-xl">
                <div className="p-2 bg-gray-50 rounded-xl text-gray-400 group-hover:bg-gray-900 group-hover:text-white transition-all">
                  <User size={18} />
                </div>
                <span>{vendor.ownerName || vendor.name || 'Anonymous User'}</span>
              </div>
            </div>
            <div className="space-y-2 group">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                Business Email
              </p>
              <div className="flex items-center gap-3 text-gray-900 font-bold text-xl">
                <div className="p-2 bg-gray-50 rounded-xl text-gray-400 group-hover:bg-gray-900 group-hover:text-white transition-all">
                  <Mail size={18} />
                </div>
                <span className="break-all font-bold text-xl" title={vendor.email}>
                  {vendor.email}
                </span>
              </div>
            </div>
            <div className="space-y-2 group">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                Contact Number
              </p>
              <div className="flex items-center gap-3 text-gray-900 font-bold text-xl">
                <div className="p-2 bg-gray-50 rounded-xl text-gray-400 group-hover:bg-gray-900 group-hover:text-white transition-all">
                  <Phone size={18} />
                </div>
                <span>{vendor.phone || 'N/A'}</span>
              </div>
            </div>
            {vendor.alternativePhone && (
              <div className="space-y-2 group animate-in fade-in slide-in-from-left-4 duration-500">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                  Alternative Contact
                </p>
                <div className="flex items-center gap-3 text-gray-900 font-bold text-xl">
                  <div className="p-2 bg-gray-50 rounded-xl text-gray-400 group-hover:bg-gray-900 group-hover:text-white transition-all">
                    <Phone size={18} />
                  </div>
                  <span>{vendor.alternativePhone}</span>
                </div>
              </div>
            )}
            <div className="space-y-2 group">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                Business Location
              </p>
              <div className="flex items-center gap-3 text-gray-900 font-bold text-xl">
                <div className="p-2 bg-gray-50 rounded-xl text-gray-400 group-hover:bg-gray-900 group-hover:text-white transition-all">
                  <MapPin size={18} />
                </div>
                <span
                  className="line-clamp-3 leading-[1.3] text-lg font-bold break-words"
                  title={vendor.address}
                >
                  {vendor.address || 'Global/Online'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Integrated Business Verification Suite - Standard Readability */}
        <div className="px-8 lg:px-12 pb-10 space-y-8 group">
          {/* Section Indicator - Minimalist Divider */}
          <div className="flex items-center gap-4 border-t border-gray-50 pt-8">
            <ShieldCheck size={20} className="text-gray-300" />
            <h3 className="font-black text-gray-400 text-xs uppercase tracking-[0.2em]">
              Verified Business Credentials
            </h3>
            <div className="h-px bg-gray-50 flex-1" />
          </div>

          <div className="flex flex-col gap-10">
            {/* Identity Grid - Flows naturally */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
              {details.length > 0
                ? details.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                      <div className="p-2.5 bg-gray-50 rounded-xl text-gray-400 shrink-0">
                        <item.icon size={18} />
                      </div>
                      <div className="space-y-1 min-w-0">
                        <p className="text-xs font-black text-gray-400 uppercase tracking-[0.1em] leading-none">
                          {item.label}
                        </p>
                        <p className="font-black text-gray-900 text-base tracking-tight leading-tight break-all">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  ))
                : null}
            </div>

            {/* Document Previews - New Line */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 border-t border-gray-50 pt-4">
              {documents.length > 0
                ? documents.map((doc, idx) => {
                    const Icon = doc.icon
                    const isImage =
                      typeof doc.value === 'string' &&
                      (doc.value.match(/\.(jpeg|jpg|gif|png)$/) ||
                        doc.value.includes('cloudinary') ||
                        doc.value.includes('amazonaws'))

                    return (
                      <div
                        key={idx}
                        className="group bg-white rounded-[1.5rem] border border-gray-100 p-4 flex flex-col gap-4 hover:border-gray-900/10 transition-all duration-300"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5 overflow-hidden">
                            <Icon size={16} className="text-gray-400 shrink-0" />
                            <h4 className="font-black text-gray-400 text-xs uppercase tracking-wider truncate">
                              {doc.label}
                            </h4>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 rounded-xl text-gray-300 hover:text-indigo-600 transition-colors shrink-0"
                            onClick={() => window.open(doc.value, '_blank')}
                          >
                            <ExternalLink size={14} />
                          </Button>
                        </div>

                        <div className="aspect-[4/5] bg-gray-50 rounded-2xl border border-gray-50 overflow-hidden flex items-center justify-center relative shadow-inner group-hover:bg-white group-hover:border-gray-100 transition-all duration-300">
                          {isImage ? (
                            <img
                              src={doc.value}
                              alt={doc.label}
                              className="w-full h-full object-contain p-4 mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
                            />
                          ) : (
                            <div className="flex flex-col items-center gap-3 text-gray-200">
                              <FileText size={40} strokeWidth={1} />
                              <span className="text-xs font-black uppercase tracking-[0.1em] opacity-30 text-center px-2">
                                Secure Record
                              </span>
                            </div>
                          )}
                          <div
                            className="absolute inset-0 bg-gray-900/0 group-hover:bg-gray-900/5 transition-all flex items-center justify-center cursor-pointer"
                            onClick={() => window.open(doc.value, '_blank')}
                          />
                        </div>
                      </div>
                    )
                  })
                : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
