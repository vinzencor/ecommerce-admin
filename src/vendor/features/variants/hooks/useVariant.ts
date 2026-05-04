import { useQuery } from '@tanstack/react-query'
import { getVariants, type VariantQueryParams } from '../api/variant.api'

const VARIANT_KEY = 'variants'

export function useVariants(params?: VariantQueryParams) {
  return useQuery({
    queryKey: [VARIANT_KEY, params],
    queryFn: () => getVariants(params),
  })
}
