import type { SettingsValues } from '../schemas/settings.schema'

// Mock initial state
export const MOCK_SETTINGS: SettingsValues = {
  general: {
    siteName: 'Codeedex Ecommerce',
    siteDescription: 'Premium ecommerce platform for modern businesses.',
    contactEmail: 'support@codeedex.com',
    contactPhone: '9876543210',
    seoTitle: 'Codeedex | Best Ecommerce Store',
    seoDescription: 'Shop the latest products with Codeedex.',
    seoKeywords: 'ecommerce, shop, online store',
  },
  payment: {
    razorpayEnabled: true,
    razorpayKeyId: 'rzp_test_12345',
    razorpayKeySecret: '********',
    stripeEnabled: false,
    stripePublishableKey: '',
    stripeSecretKey: '',
  },
  communication: {
    emailProvider: 'smtp',
    smtpHost: 'smtp.gmail.com',
    smtpPort: '587',
    smtpUser: 'notifications@codeedex.com',
    smtpPass: '********',
    twilioSid: '',
    twilioAuthToken: '',
    twilioPhoneNumber: '',
  },
  localization: {
    defaultCurrency: 'INR',
    currencySymbol: '₹',
    dateFormat: 'DD/MM/YYYY',
    timezone: 'Asia/Kolkata',
    defaultLanguage: 'English',
  },
  shipping: {
    shippingEnabled: true,
    defaultShippingRate: 50,
    freeShippingThreshold: 500,
    enabledCarriers: ['delhivery', 'shiprocket'],
    zones: [
      { id: '1', name: 'Local (State)', pinCodes: '400001, 400002', rate: 40 },
      { id: '2', name: 'National', pinCodes: '*', rate: 80 },
    ],
    carrierIntegrations: {
      delhiveryEnabled: false,
      delhiveryApiKey: '',
      shiprocketEnabled: false,
      shiprocketEmail: '',
      shiprocketPassword: '',
    },
  },
}

const SETTINGS_KEY = 'admin_settings'

export const settingsApi = {
  getSettings: async (): Promise<SettingsValues> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const saved = localStorage.getItem(SETTINGS_KEY)
        resolve(saved ? JSON.parse(saved) : MOCK_SETTINGS)
      }, 500)
    })
  },
  updateSettings: async (
    settings: SettingsValues
  ): Promise<{ success: boolean; message: string }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
        resolve({ success: true, message: 'Settings updated successfully' })
      }, 800)
    })
  },
}
