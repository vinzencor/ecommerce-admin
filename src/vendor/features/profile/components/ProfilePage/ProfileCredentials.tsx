import { ShieldCheck, Landmark, CreditCard } from 'lucide-react'
import type { VendorProfile } from '../../api/profile.api'

interface ProfileCredentialsProps {
  vendor: VendorProfile
}

export default function ProfileCredentials({ vendor }: ProfileCredentialsProps) {
  const businessDetails = [
    { label: 'GST Number', value: vendor.gstNumber, icon: ShieldCheck },
    { label: 'Bank Name', value: vendor.bankName, icon: Landmark },
    { label: 'A/C Number', value: vendor.bankAccountNumber, icon: CreditCard },
    { label: 'IFSC Code', value: vendor.bankIfsCode, icon: Landmark },
  ].filter((d) => d.value)

  return (
    <div className="px-8 lg:px-12 pb-10 space-y-8">
      <div className="flex items-center gap-4 border-t border-gray-50 pt-8">
        <ShieldCheck size={20} className="text-gray-300" />
        <h3 className="font-black text-gray-400 text-xs uppercase tracking-[0.2em]">
          Verified Business Credentials
        </h3>
        <div className="h-px bg-gray-50 flex-1" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-8">
        {businessDetails.map((item, idx) => (
          <div key={idx} className="flex items-start gap-4">
            <div className="p-2.5 bg-gray-50 rounded-xl text-gray-400 shrink-0">
              <item.icon size={18} />
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.1em]">
                {item.label}
              </p>
              <p className="font-black text-gray-900 text-base break-all uppercase tracking-tight">
                {item.value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
