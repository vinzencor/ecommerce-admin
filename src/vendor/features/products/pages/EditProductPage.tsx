import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Info, Settings, ShieldCheck, ChevronLeft, ChevronRight, Layers } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useForm, useWatch, type SubmitHandler } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { productSchema } from '../schemas/product.schema'
import type { ProductFormValues } from '../schemas/product.schema'
import { useProductDetail, useProductActions } from '../hooks/useProduct'

import AddProductHeader from '../components/AddProductPage/AddProductHeader'
import AddProductStepper from '../components/AddProductPage/AddProductStepper'
import GeneralInfoStep from '../components/AddProductPage/GeneralInfoStep'
import SpecsStep from '../components/AddProductPage/SpecsStep'
import VariantsStep from '../components/AddProductPage/VariantsStep'
import PoliciesStep from '../components/AddProductPage/PoliciesStep'
import FormStepSkeleton from '../components/AddProductPage/FormStepSkeleton'

const steps = [
  { id: 'general', title: 'General Info', icon: Info },
  { id: 'specs', title: 'Specifications', icon: Settings },
  { id: 'variants', title: 'Variants', icon: Layers },
  { id: 'policies', title: 'Policies', icon: ShieldCheck },
]

export default function EditProductPage() {
  const { id } = useParams()
  const [currentStep, setCurrentStep] = useState(0)

  const { data: productData, isLoading: isFetching } = useProductDetail(id)
  const { updateProduct, isPending } = useProductActions()

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      productName: '',
      brandId: '',
      categoryId: '',
      description: '',
      taxPercentage: 0,
      highlights: [{ label: '', value: '' }],
      codAllowed: true,
      codExtraCharge: 0,
      returnAllowed: true,
      returnDays: 7,
      addedByAdmin: false,
      keywords: '',
      variants: [],
    },
  })

  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { errors },
  } = form

  useEffect(() => {
    if (productData?.data) {
      const p = productData.data
      reset({
        productName: p.productName,
        brandId: p.brandId || '',
        categoryId: p.categoryId,
        description: p.description,
        taxPercentage: p.taxPercentage,
        highlights: p.highlights || [{ label: '', value: '' }],
        codAllowed: p.codAllowed,
        codExtraCharge: p.codExtraCharge || 0,
        returnAllowed: p.returnAllowed,
        returnDays: p.returnDays,
        addedByAdmin: p.addedByAdmin,
        keywords: p.searchKeywords?.join(', ') || '',
        variants:
          p.variants?.map((v) => ({
            sku: v.sku,
            price: v.price,
            costPrice: v.costPrice,
            discount: v.discount || 0,
            stock: v.stock,
            isPrimary: !!v.isPrimary,
            selections:
              v.selections?.map((s) => ({
                variantNameId: s.variantNameId || s.variantName?.id,
                value: s.variantValue?.value || '',
              })) || [],
            images: v.images?.map((img) => img.imageUrl) || [],
            video: v.videos?.[0]?.videoUrl || null,
            manufactureDate: v.manufactureDate ? v.manufactureDate.split('T')[0] : '',
            expiryDate: v.expiryDate ? v.expiryDate.split('T')[0] : '',
          })) || [],
      })
    }
  }, [productData, reset])

  const productName = useWatch({
    control,
    name: 'productName',
  })

  const selectedCategoryId = useWatch({
    control,
    name: 'categoryId',
  })

  const onSubmit: SubmitHandler<ProductFormValues> = (data) => {
    const formData = new FormData()

    formData.append('productName', data.productName)
    if (data.brandId) {
      formData.append('brandId', data.brandId)
    }
    formData.append('categoryId', data.categoryId)
    formData.append('description', data.description)
    formData.append('taxPercentage', String(data.taxPercentage))
    formData.append('codAllowed', String(data.codAllowed))
    if (data.codExtraCharge !== undefined) {
      formData.append('codExtraCharge', String(data.codExtraCharge))
    }
    formData.append('returnAllowed', String(data.returnAllowed))
    formData.append('returnDays', String(data.returnDays))
    formData.append('addedByAdmin', String(data.addedByAdmin))

    console.log('[EditProductPage] Submitting FormData:', Object.fromEntries(formData.entries()))

    formData.append('highlights', JSON.stringify(data.highlights))

    if (data.keywords) {
      const keywordsArray = data.keywords
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean)
      keywordsArray.forEach((k) => formData.append('searchKeywords', k))
    }

    if (data.variants && data.variants.length > 0) {
      const variantsData = data.variants.map((v) => {
        const { images, video, ...rest } = v
        return {
          ...rest,
          images: images?.filter((img) => typeof img === 'string') || [],
          videos: typeof video === 'string' && video ? [video] : [],
        }
      })
      formData.append('variants', JSON.stringify(variantsData))

      data.variants.forEach((v, index) => {
        if (v.images) {
          v.images.forEach((img: File | string) => {
            if (img instanceof File) {
              formData.append(`variant_images_${index}`, img)
            }
          })
        }
        if (v.video instanceof File) {
          formData.append(`variant_videos_${index}`, v.video)
        }
      })
    }

    if (id) {
      updateProduct.mutate({ id, formData })
    }
  }

  const nextStep = async () => {
    let fieldsToValidate: (keyof ProductFormValues)[] = []

    if (currentStep === 0) {
      fieldsToValidate = ['productName', 'brandId', 'categoryId', 'description']
    } else if (currentStep === 1) {
      fieldsToValidate = ['highlights', 'taxPercentage']
    } else if (currentStep === 2) {
      fieldsToValidate = ['variants']
    }

    const isValid = await form.trigger(fieldsToValidate)

    if (isValid && currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  if (isFetching) {
    return (
      <div className="mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <AddProductHeader isEdit={true} productName="Loading..." />
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <FormStepSkeleton />
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <AddProductHeader isEdit={true} productName={productName} />

      <AddProductStepper steps={steps} currentStep={currentStep} onStepClick={setCurrentStep} />

      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <form className="space-y-8" onSubmit={handleSubmit(onSubmit)}>
          {currentStep === 0 && (
            <GeneralInfoStep register={register} errors={errors} control={control} />
          )}
          {currentStep === 1 && <SpecsStep register={register} errors={errors} control={control} />}
          {currentStep === 2 && (
            <VariantsStep
              register={register}
              errors={errors}
              control={control}
              setValue={setValue}
              categoryId={selectedCategoryId}
            />
          )}
          {currentStep === 3 && <PoliciesStep register={register} control={control} />}
        </form>
      </div>

      <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
        <Button
          variant="ghost"
          onClick={prevStep}
          disabled={currentStep === 0}
          className="h-12 px-6 rounded-xl font-bold flex items-center gap-2"
        >
          <ChevronLeft size={18} />
          Previous
        </Button>

        {currentStep === steps.length - 1 ? (
          <Button
            onClick={() =>
              handleSubmit(onSubmit, (err) => {
                console.error('[EditProductPage] Validation Errors:', err)
              })()
            }
            disabled={isPending}
            className="h-12 px-8 bg-gray-900 hover:bg-black text-white font-bold rounded-xl shadow-lg transition-all"
          >
            {isPending ? 'Processing...' : 'Update Product'}
          </Button>
        ) : (
          <Button
            onClick={nextStep}
            className="h-12 px-8 bg-gray-900 hover:bg-black text-white font-bold rounded-xl shadow-lg transition-all flex items-center gap-2"
          >
            Next Step
            <ChevronRight size={18} />
          </Button>
        )}
      </div>
    </div>
  )
}
