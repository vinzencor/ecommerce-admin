import { z } from 'zod'

export const generalSettingsSchema = z.object({
  siteName: z.string().min(2, 'Site name is required'),
  siteDescription: z.string().min(10, 'Description should be at least 10 characters'),
  contactEmail: z.string().email('Invalid email address'),
  contactPhone: z.string().min(10, 'Phone must be at least 10 digits'),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  seoKeywords: z.string().optional(),
})

export const paymentSettingsSchema = z.object({
  razorpayEnabled: z.boolean(),
  razorpayKeyId: z.string().optional(),
  razorpayKeySecret: z.string().optional(),
  stripeEnabled: z.boolean(),
  stripePublishableKey: z.string().optional(),
  stripeSecretKey: z.string().optional(),
})

export const communicationSettingsSchema = z.object({
  emailProvider: z.enum(['smtp', 'ses', 'sendgrid']),
  smtpHost: z.string().optional(),
  smtpPort: z.string().optional(),
  smtpUser: z.string().optional(),
  smtpPass: z.string().optional(),
  twilioSid: z.string().optional(),
  twilioAuthToken: z.string().optional(),
  twilioPhoneNumber: z.string().optional(),
})

export const localizationSettingsSchema = z.object({
  defaultCurrency: z.string(),
  currencySymbol: z.string(),
  dateFormat: z.string(),
  timezone: z.string(),
  defaultLanguage: z.string(),
})

export const shippingSettingsSchema = z.object({
  shippingEnabled: z.boolean(),
  defaultShippingRate: z.number().min(0),
  freeShippingThreshold: z.number().min(0),
  enabledCarriers: z.array(z.string()),
  zones: z.array(
    z.object({
      id: z.string(),
      name: z.string().min(1, 'Zone name is required'),
      pinCodes: z.string().min(1, 'Pin codes are required'),
      rate: z.number().min(0),
    })
  ),
  carrierIntegrations: z.object({
    delhiveryEnabled: z.boolean(),
    delhiveryApiKey: z.string().optional(),
    shiprocketEnabled: z.boolean(),
    shiprocketEmail: z.string().optional(),
    shiprocketPassword: z.string().optional(),
  }),
})

export const settingsSchema = z.object({
  general: generalSettingsSchema,
  payment: paymentSettingsSchema,
  communication: communicationSettingsSchema,
  localization: localizationSettingsSchema,
  shipping: shippingSettingsSchema,
})

export type GeneralSettingsValues = z.infer<typeof generalSettingsSchema>
export type PaymentSettingsValues = z.infer<typeof paymentSettingsSchema>
export type CommunicationSettingsValues = z.infer<typeof communicationSettingsSchema>
export type LocalizationSettingsValues = z.infer<typeof localizationSettingsSchema>
export type ShippingSettingsValues = z.infer<typeof shippingSettingsSchema>
export type SettingsValues = z.infer<typeof settingsSchema>
