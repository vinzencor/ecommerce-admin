import { useQuery } from '@tanstack/react-query'
import { getProductExpiry } from '../api/expiry.api'

export const useProductExpiry = (
  search = '',
  status = 'all',
  fromDate?: string,
  toDate?: string
) => {
  return useQuery({
    queryKey: ['product-expiry', search, status, fromDate, toDate],
    queryFn: () => getProductExpiry(search, status, fromDate, toDate),
  })
}
