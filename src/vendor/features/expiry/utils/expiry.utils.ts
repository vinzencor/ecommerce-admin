/**
 * Expiry management constants and utilities
 */

export const EXPIRY_WARNING_THRESHOLD_DAYS = 30
export const MS_PER_DAY = 24 * 60 * 60 * 1000
export const EXPIRY_WARNING_THRESHOLD_MS = EXPIRY_WARNING_THRESHOLD_DAYS * MS_PER_DAY

export type ExpiryStatus = 'Expired' | 'Expiring Soon' | 'Healthy'

/**
 * Calculates the expiry status of an item based on its expiry date.
 * @param expiryDateStr The expiry date string
 * @returns ExpiryStatus
 */
export const getExpiryStatus = (expiryDateStr: string | null | undefined): ExpiryStatus => {
  if (!expiryDateStr) return 'Healthy'

  const now = new Date()
  const expiryDate = new Date(expiryDateStr)
  const thirtyDaysFromNow = new Date(now.getTime() + EXPIRY_WARNING_THRESHOLD_MS)

  if (expiryDate < now) {
    return 'Expired'
  } else if (expiryDate < thirtyDaysFromNow) {
    return 'Expiring Soon'
  }

  return 'Healthy'
}
