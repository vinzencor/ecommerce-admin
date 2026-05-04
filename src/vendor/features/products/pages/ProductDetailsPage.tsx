import { useParams } from 'react-router-dom'
import ProductDetailsHeader from '../components/ProductDetailsPage/ProductDetailsHeader'
import ProductDetailsInfo from '../components/ProductDetailsPage/ProductDetailsInfo'
import ProductDetailsVariants from '../components/ProductDetailsPage/ProductDetailsVariants'
// import ProductDetailsStats from '../components/ProductDetailsPage/ProductDetailsStats'

import ProductDetailsSkeleton from '../components/ProductDetailsPage/ProductDetailsSkeleton'

import { useProductDetail } from '../hooks/useProduct'

export default function ProductDetailsPage() {
  const { id } = useParams()
  const { data, isLoading } = useProductDetail(id)
  const product = data?.data

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="h-20 w-3/4 bg-gray-50 rounded-2xl animate-pulse" />
        <ProductDetailsSkeleton />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-400">Product not found</h2>
      </div>
    )
  }

  const primaryVariant = product.variants?.find((v) => v.isPrimary) || product.variants?.[0]
  const displayPrice = product.price || primaryVariant?.price || 0
  const displayStock = product.stock || product.totalStock || primaryVariant?.stock || 0
  const displaySku = product.sku || primaryVariant?.sku || 'N/A'

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <ProductDetailsHeader
        id={product.id}
        name={product.productName}
        category={product.category?.name || 'Uncategorized'}
        brandName={product.brand_rel?.brandName || 'No Brand'}
      />

      <div className="space-y-12">
        {/* Row 1: Product Info */}
        <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm">
          <ProductDetailsInfo
            name={product.productName}
            brandName={product.brand_rel?.brandName || 'No Brand'}
            description={product.description}
            highlights={product.highlights || []}
            codAllowed={product.codAllowed}
            returnAllowed={product.returnAllowed}
            returnDays={product.returnDays}
            taxPercentage={product.taxPercentage}
            addedByAdmin={product.addedByAdmin}
            sku={displaySku}
            price={displayPrice}
            stock={displayStock}
          />
        </div>

        {/* Row 2: Variants */}
        <div className="space-y-8">
          <ProductDetailsVariants variants={product.variants || []} />
        </div>
      </div>
    </div>
  )
}
