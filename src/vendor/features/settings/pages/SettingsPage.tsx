import { useForm, FormProvider } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { vendorSettingsSchema, type VendorSettingsValues } from '../schemas/settings.schema'
import { useVendorSettings, useUpdateVendorSettings } from '../hooks/useSettings'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import GeneralSettings from '../components/SettingsPage/GeneralSettings'
import AccountSettings from '../components/SettingsPage/AccountSettings'
import PayoutSettings from '../components/SettingsPage/PayoutSettings'
import { useEffect } from 'react'
import { Settings, Save, Store, User, CreditCard } from 'lucide-react'

export default function SettingsPage() {
  const { data: settingsData, isLoading } = useVendorSettings()
  const { mutate: updateSettings, isPending } = useUpdateVendorSettings()

  const methods = useForm<VendorSettingsValues>({
    resolver: zodResolver(vendorSettingsSchema),
  })

  const { reset, handleSubmit } = methods

  useEffect(() => {
    if (settingsData?.data) {
      reset(settingsData.data)
    }
  }, [settingsData, reset])

  const onSubmit = (data: VendorSettingsValues) => {
    updateSettings(data)
  }

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto space-y-8 animate-pulse">
        <div className="flex justify-between items-center">
          <div className="space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-10 w-64" />
          </div>
          <Skeleton className="h-12 w-40 rounded-2xl" />
        </div>
        <Skeleton className="h-14 w-full rounded-2xl" />
        <div className="bg-white p-10 rounded-[40px] border border-gray-100 min-h-[400px] space-y-8">
          <div className="grid grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-12 w-full rounded-2xl" />
              </div>
            ))}
          </div>
          <div className="space-y-2">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-32 w-full rounded-2xl" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gray-900 rounded-2xl shadow-lg shadow-gray-200">
            <Settings className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Settings</h1>
            <p className="text-gray-500 font-medium">Manage your store profile and security</p>
          </div>
        </div>

        <Button
          onClick={handleSubmit(onSubmit)}
          disabled={isPending}
          className="h-12 px-8 bg-gray-900 hover:bg-black text-white font-bold rounded-xl shadow-lg shadow-gray-200 transition-all flex items-center gap-2 active:scale-[0.98] disabled:opacity-50"
        >
          {isPending ? (
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Save className="w-5 h-5" />
          )}
          {isPending ? 'Saving Changes...' : 'Save All Settings'}
        </Button>
      </div>

      <FormProvider {...methods}>
        <Tabs defaultValue="general" className="w-full">
          <TabsList className="bg-white/50 backdrop-blur-sm p-1.5 rounded-2xl border border-gray-100 mb-8 w-full md:w-fit h-auto flex flex-col md:flex-row gap-1 shadow-sm">
            <TabsTrigger
              value="general"
              className="rounded-xl px-8 py-3.5 font-black text-[10px] uppercase tracking-widest data-[state=active]:bg-gray-900 data-[state=active]:text-white transition-all flex items-center gap-2.5"
            >
              <Store className="w-4 h-4" />
              Store Profile
            </TabsTrigger>
            <TabsTrigger
              value="account"
              className="rounded-xl px-8 py-3.5 font-black text-[10px] uppercase tracking-widest data-[state=active]:bg-gray-900 data-[state=active]:text-white transition-all flex items-center gap-2.5"
            >
              <User className="w-4 h-4" />
              Account Security
            </TabsTrigger>
            <TabsTrigger
              value="payout"
              className="rounded-xl px-8 py-3.5 font-black text-[10px] uppercase tracking-widest data-[state=active]:bg-gray-900 data-[state=active]:text-white transition-all flex items-center gap-2.5"
            >
              <CreditCard className="w-4 h-4" />
              Payout Info
            </TabsTrigger>
          </TabsList>

          <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] min-h-[450px]">
            <TabsContent value="general">
              <GeneralSettings />
            </TabsContent>
            <TabsContent value="account">
              <AccountSettings />
            </TabsContent>
            <TabsContent value="payout">
              <PayoutSettings />
            </TabsContent>
          </div>
        </Tabs>
      </FormProvider>
    </div>
  )
}
