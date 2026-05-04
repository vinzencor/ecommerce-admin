import type { VendorSettingsValues } from '../schemas/settings.schema'

export interface SettingsResponse {
  success: boolean
  message: string
  data: VendorSettingsValues
}

export const getVendorSettings = async (): Promise<SettingsResponse> => {
  // In a real app, this would be a real endpoint
  // const response = await api.get('/vendor/settings')
  // return response.data

  return {
    success: true,
    message: 'Settings fetched successfully',
    data: {
      general: {
        storeName: 'Tech Electro Store',
        storeDescription: 'Your one-stop shop for all things electronic and gadgets.',
        contactEmail: 'contact@techelectro.com',
        contactPhone: '+91 98765 43210',
        address: '123 Tech Park, Bangalore, KA, 560001',
      },
      account: {
        email: 'vendor@techelectro.com',
      },
      payout: {
        accountName: 'Tech Electro Pvt Ltd',
        bankName: 'HDFC Bank',
        accountNumber: 'XXXX-XXXX-1234',
        ifsc: 'HDFC0001234',
      },
    },
  }
}

export const updateVendorSettings = async (
  data: VendorSettingsValues
): Promise<SettingsResponse> => {
  // const response = await api.put('/vendor/settings', data)
  // return response.data

  console.log('Updating vendor settings:', data)
  return {
    success: true,
    message: 'Settings updated successfully',
    data,
  }
}
