import { useQuery } from '@tanstack/react-query'
import { getBrands, type BrandQueryParams } from '../api/brand.api'

const BRAND_KEY = 'brands'

export function useBrands(params?: BrandQueryParams) {
  return useQuery({
    queryKey: [BRAND_KEY, params],
    queryFn: () => getBrands(params),
  })
}
