import { Settings, Save, ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export default function ReferralSettingsPage() {
  const navigate = useNavigate()

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/admin/referrals')}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Settings className="text-gray-600" size={32} />
              Referral Settings
            </h1>
            <p className="text-gray-500 mt-1">Configure your referral rewards and rules.</p>
          </div>
        </div>
        <button className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all shadow-sm">
          <Save size={20} />
          Save Changes
        </button>
      </div>

      <div className="grid gap-6">
        {/* General Settings */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Program Status</h3>
              <p className="text-sm text-gray-500">Enable or disable the referral program.</p>
            </div>
            <Switch checked={true} />
          </div>

          <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-gray-50">
            <div className="space-y-2">
              <Label htmlFor="rewardType">Reward Type</Label>
              <Select defaultValue="flat">
                <SelectTrigger
                  id="rewardType"
                  className="h-12 rounded-xl border-gray-100 bg-gray-50/50"
                >
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="flat">Flat Amount (₹)</SelectItem>
                  <SelectItem value="percentage">Percentage (%)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="rewardValue">Referrer Reward</Label>
              <Input
                id="rewardValue"
                type="number"
                placeholder="e.g. 500"
                defaultValue={500}
                className="h-12 rounded-xl border-gray-100 bg-gray-50/50"
              />
            </div>
          </div>
        </div>

        {/* Friend's Reward */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Friend's Incentive</h3>
            <p className="text-sm text-gray-500">
              What the referred person gets on their first purchase.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="friendRewardType">Incentive Type</Label>
              <Select defaultValue="percentage">
                <SelectTrigger
                  id="friendRewardType"
                  className="h-12 rounded-xl border-gray-100 bg-gray-50/50"
                >
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="flat">Flat Discount (₹)</SelectItem>
                  <SelectItem value="percentage">Percentage Discount (%)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="friendRewardValue">Incentive Value</Label>
              <Input
                id="friendRewardValue"
                type="number"
                placeholder="e.g. 10"
                defaultValue={10}
                className="h-12 rounded-xl border-gray-100 bg-gray-50/50"
              />
            </div>
          </div>
        </div>

        {/* Rules */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Program Rules</h3>
            <p className="text-sm text-gray-500">Define conditions for reward eligibility.</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="minOrder">Minimum Purchase Amount (for Referrer Reward)</Label>
              <Input
                id="minOrder"
                type="number"
                placeholder="e.g. 999"
                defaultValue={999}
                className="h-12 rounded-xl border-gray-100 bg-gray-50/50"
              />
              <p className="text-xs text-gray-400">
                The referrer only gets rewarded after the friend spends this much.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="validity">Reward Validity (Days)</Label>
              <Input
                id="validity"
                type="number"
                placeholder="e.g. 30"
                defaultValue={30}
                className="h-12 rounded-xl border-gray-100 bg-gray-50/50"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
