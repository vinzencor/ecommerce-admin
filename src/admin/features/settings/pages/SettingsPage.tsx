import { useForm, FormProvider } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { settingsSchema, type SettingsValues } from '../schemas/settings.schema'
import { useSettings, useUpdateSettings } from '../hooks/useSettings'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import GeneralSettings from '../components/SettingsPage/GeneralSettings'
import PaymentGateways from '../components/SettingsPage/PaymentGateways'
import CommunicationConfig from '../components/SettingsPage/CommunicationConfig'
import LocalizationSettings from '../components/SettingsPage/LocalizationSettings'
import ShippingSettings from '../components/SettingsPage/ShippingSettings'
import { useEffect } from 'react'
import { Settings, Save, Globe, CreditCard, Mail, Sliders, Truck } from 'lucide-react'

export default function SettingsPage() {
  const { data: settingsData, isLoading } = useSettings()
  const { mutate: updateSettings, isPending } = useUpdateSettings()

  const methods = useForm<SettingsValues>({
    resolver: zodResolver(settingsSchema),
  })

  const { reset, handleSubmit } = methods

  useEffect(() => {
    if (settingsData) {
      reset(settingsData)
    }
  }, [settingsData, reset])

  const onSubmit = (data: SettingsValues) => {
    updateSettings(data)
  }

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900" />
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Settings className="w-5 h-5 text-gray-400" />
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Platform Administration
            </span>
          </div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight leading-tight">
            Settings
          </h1>
        </div>
        <Button
          onClick={handleSubmit(onSubmit)}
          disabled={isPending}
          className="h-12 px-8 bg-gray-900 hover:bg-black text-white font-bold rounded-2xl shadow-lg transition-all flex items-center gap-2"
        >
          {isPending ? <Save className="animate-spin w-4 h-4" /> : <Save className="w-4 h-4" />}
          {isPending ? 'Saving...' : 'Save All Changes'}
        </Button>
      </div>

      <FormProvider {...methods}>
        <Tabs defaultValue="general" className="w-full">
          <TabsList className="bg-white p-1 rounded-2xl border border-gray-100 mb-8 w-full md:w-auto h-auto grid grid-cols-2 md:flex md:gap-2">
            <TabsTrigger
              value="general"
              className="rounded-xl px-6 py-3 font-bold text-xs uppercase tracking-widest data-[state=active]:bg-gray-900 data-[state=active]:text-white transition-all flex items-center gap-2"
            >
              <Globe className="w-4 h-4" />
              General
            </TabsTrigger>
            <TabsTrigger
              value="payment"
              className="rounded-xl px-6 py-3 font-bold text-xs uppercase tracking-widest data-[state=active]:bg-gray-900 data-[state=active]:text-white transition-all flex items-center gap-2"
            >
              <CreditCard className="w-4 h-4" />
              Payments
            </TabsTrigger>
            <TabsTrigger
              value="communication"
              className="rounded-xl px-6 py-3 font-bold text-xs uppercase tracking-widest data-[state=active]:bg-gray-900 data-[state=active]:text-white transition-all flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              Communications
            </TabsTrigger>
            <TabsTrigger
              value="localization"
              className="rounded-xl px-6 py-3 font-bold text-xs uppercase tracking-widest data-[state=active]:bg-gray-900 data-[state=active]:text-white transition-all flex items-center gap-2"
            >
              <Sliders className="w-4 h-4" />
              Localization
            </TabsTrigger>
            <TabsTrigger
              value="shipping"
              className="rounded-xl px-6 py-3 font-bold text-xs uppercase tracking-widest data-[state=active]:bg-gray-900 data-[state=active]:text-white transition-all flex items-center gap-2"
            >
              <Truck className="w-4 h-4" />
              Shipping
            </TabsTrigger>
          </TabsList>

          <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm min-h-[400px]">
            <TabsContent value="general">
              <GeneralSettings />
            </TabsContent>
            <TabsContent value="payment">
              <PaymentGateways />
            </TabsContent>
            <TabsContent value="communication">
              <CommunicationConfig />
            </TabsContent>
            <TabsContent value="localization">
              <LocalizationSettings />
            </TabsContent>
            <TabsContent value="shipping">
              <ShippingSettings />
            </TabsContent>
          </div>
        </Tabs>
      </FormProvider>
    </div>
  )
}
