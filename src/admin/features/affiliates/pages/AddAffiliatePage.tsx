import { useState } from 'react'
import { UserPlus, ArrowLeft, Save, Star, Info, Hash, UserCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useNavigate } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { toast } from 'sonner' // Assuming sonner is available based on App.tsx

export default function AddAffiliatePage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    handle: '',
    type: 'Influencer',
    couponCode: '',
    commission: '10',
    bio: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Get existing affiliates from localStorage
    const stored = localStorage.getItem('affiliates')
    let currentAffiliates = []
    try {
      currentAffiliates = stored ? JSON.parse(stored) : []
    } catch (err) {
      console.error('Error parsing affiliates:', err)
      currentAffiliates = []
    }

    // Create new affiliate object
    const newAffiliate = {
      id: Math.random().toString(36).substring(2, 9),
      name: formData.name,
      handle: formData.handle || `@${formData.name.toLowerCase().replace(/\s+/g, '_')}`,
      type: formData.type,
      couponCode: formData.couponCode,
      status: 'active',
      totalSales: 0,
      commission: `${formData.commission}%`,
      joinedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
      }),
    }

    // Save updated list back to localStorage
    const updatedAffiliates = [...currentAffiliates, newAffiliate]
    localStorage.setItem('affiliates', JSON.stringify(updatedAffiliates))

    toast.success('Affiliate recruited successfully!', {
      description: `${formData.name} has been added to the system.`,
    })
    navigate('/admin/affiliates')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12 animate-in slide-in-from-bottom duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 text-black">
          <Button
            variant="ghost"
            className="rounded-full h-10 w-10 p-0 text-black "
            onClick={() => navigate('/admin/affiliates')}
          >
            <ArrowLeft size={20} />
          </Button>
          <div className="p-2 bg-gray-900 rounded-xl shadow-lg">
            <UserPlus className="text-white" size={20} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
              Recruit New Affiliate
            </h1>
            <p className="text-sm text-gray-500">
              Register a new influencer or actor to promote your products
            </p>
          </div>
        </div>
        <Button
          onClick={handleSubmit}
          className="bg-gray-900 hover:bg-black text-white h-11 px-6 rounded-xl shadow-lg font-bold"
        >
          <Save size={18} className="mr-2" />
          Save Affiliate
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6 ">
        {/* Basic Info */}
        <div className="md:col-span-2 space-y-6">
          <Card className="border-gray-100 shadow-sm rounded-2xl overflow-hidden text-black ">
            <CardHeader className="bg-gray-50/50 border-b border-gray-100">
              <CardTitle className="text-sm font-bold uppercase tracking-wider text-gray-500 flex items-center gap-2">
                <UserCircle size={16} />
                Profile Information
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 uppercase">Full Name</label>
                  <Input
                    placeholder="e.g. Johnny Depp"
                    className="h-11 rounded-xl border-gray-200"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 uppercase">Social Handle</label>
                  <Input
                    placeholder="e.g. @johnnyofficial"
                    className="h-11 rounded-xl border-gray-200"
                    value={formData.handle}
                    onChange={(e) => setFormData({ ...formData, handle: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 uppercase">Affiliate Type</label>
                <select
                  className="w-full h-11 px-4 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                >
                  <option value="Influencer">Influencer</option>
                  <option value="Actor">Actor</option>
                  <option value="Athlete">Athlete</option>
                  <option value="Blogger">Blogger</option>
                  <option value="YouTuber">YouTuber</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 uppercase">
                  Biography & Notes
                </label>
                <textarea
                  className="w-full min-h-[120px] p-4 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                  placeholder="Tell us about this affiliate..."
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Coupon & Payout */}
        <div className="space-y-6">
          <Card className="border-gray-100 shadow-sm rounded-2xl overflow-hidden text-black ">
            <CardHeader className="bg-amber-50/50 border-b border-amber-100">
              <CardTitle className="text-sm font-bold uppercase tracking-wider text-amber-700 flex items-center gap-2">
                <Star size={16} />
                Promo Setup
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 uppercase flex items-center gap-1">
                  <Hash size={12} />
                  Coupon Code
                </label>
                <Input
                  placeholder="e.g. DEPP25"
                  className="h-11 rounded-xl border-gray-200 font-mono font-bold uppercase tracking-widest text-blue-600"
                  value={formData.couponCode}
                  onChange={(e) =>
                    setFormData({ ...formData, couponCode: e.target.value.toUpperCase() })
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 uppercase">
                  Commission Rate (%)
                </label>
                <Input
                  type="number"
                  placeholder="10"
                  className="h-11 rounded-xl border-gray-200"
                  value={formData.commission}
                  onChange={(e) => setFormData({ ...formData, commission: e.target.value })}
                />
              </div>

              <div className="p-4 bg-gray-50 rounded-xl flex gap-3 text-gray-500">
                <Info size={16} className="shrink-0 mt-0.5" />
                <p className="text-xs leading-relaxed">
                  This coupon code will give customers a discount and attribute the sale to this
                  affiliate.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-none shadow-xl rounded-2xl overflow-hidden">
            <CardContent className="p-6">
              <h3 className="text-white font-bold mb-2">Registration Status</h3>
              <p className="text-gray-400 text-xs mb-4">Set the initial state of this account.</p>
              <div className="flex gap-2">
                <div className="flex-1 p-2 border border-gray-700 rounded-lg text-center cursor-pointer hover:bg-gray-800 transition-colors">
                  <p className="text-white text-xs font-bold">Active</p>
                </div>
                <div className="flex-1 p-2 bg-gray-800 border border-gray-700 rounded-lg text-center cursor-pointer">
                  <p className="text-gray-400 text-xs font-bold">Draft</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </form>
    </div>
  )
}
