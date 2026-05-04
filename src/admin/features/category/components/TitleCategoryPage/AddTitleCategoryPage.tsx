import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Save, ArrowLeft, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import ImageUpload from '@/admin/components/shared/ImageUpload'
import { useForm } from 'react-hook-form'
import {
  useCategoryById,
  useCreateTitleCategory,
  useUpdateTitleCategory,
} from '../../hooks/useTitleCategory'

type FormValues = {
  name: string
  image: File | string | null
}

export default function AddTitleCategoryPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = !!id

  // Fetch existing data when editing
  const { data: categoryData, isLoading: isFetching } = useCategoryById(id)

  const createCategory = useCreateTitleCategory()
  const updateCategory = useUpdateTitleCategory()

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      name: '',
      image: null,
    },
  })

  const image = watch('image')
  const isLoading = createCategory.isPending || updateCategory.isPending

  // Pre-fill form on edit
  useEffect(() => {
    if (categoryData?.data) {
      const cat = categoryData.data
      reset({
        name: cat.name,
        image: cat.image || null,
      })
    }
  }, [categoryData, reset])

  const onSubmit = async (data: FormValues) => {
    const formData = new FormData()
    formData.append('name', data.name.trim())
    formData.append('level', 'TITLE')
    if (data.image instanceof File) {
      formData.append('image', data.image)
    }

    if (isEdit && id) {
      updateCategory.mutate(
        { id, formData },
        {
          onSuccess: () => {
            toast.success('Category updated successfully!')
            navigate('/admin/categories')
          },
          onError: () => toast.error('Failed to update category. Please try again.'),
        }
      )
    } else {
      createCategory.mutate(formData, {
        onSuccess: () => {
          toast.success('Category created successfully!')
          navigate('/admin/categories')
        },
        onError: () => toast.error('Failed to create category. Please try again.'),
      })
    }
  }

  if (isFetching) {
    return (
      <div className="flex items-center justify-center min-h-100">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    )
  }

  return (
    <div className="mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/admin/categories')}
            className="rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              {isEdit ? 'Edit Title Category' : 'Create Title Category'}
            </h1>
            <p className="text-gray-500 font-medium mt-1">
              {isEdit
                ? 'Update existing title category details'
                : 'Add a new title category to your store'}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="rounded-3xl border-0 shadow-[0_20px_50px_rgba(0,0,0,0.04)] bg-white/80 backdrop-blur-xl overflow-hidden">
            <CardHeader className="border-b border-gray-50">
              <CardTitle className="text-lg font-bold">General Information</CardTitle>
              <CardDescription>Enter the name and basic details</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-2.5">
                <Label htmlFor="name" className="text-sm font-semibold text-gray-700 ml-1">
                  Category Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="name"
                  {...register('name', { required: true })}
                  placeholder="e.g. Electronics, Fashion, etc."
                  className="h-12 bg-gray-50/50 border-gray-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 transition-all duration-200"
                  required
                />
                {errors.name && <span className="text-red-500 text-xs ml-1">Name is required</span>}
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8 text-center px-4 md:px-0">
          <Card className="rounded-3xl border-0 shadow-[0_20px_50px_rgba(0,0,0,0.04)] bg-white/80 backdrop-blur-xl overflow-hidden">
            <CardHeader className="border-b border-gray-50">
              <CardTitle className="text-lg font-bold">Media</CardTitle>
              <CardDescription>Upload category image</CardDescription>
            </CardHeader>
            <CardContent>
              <ImageUpload
                value={image}
                accept=".png,.jpg,.jpeg"
                description="(PNG, JPG, or JPEG)"
                onChange={(file) => {
                  if (file && !['image/png', 'image/jpeg', 'image/jpg'].includes(file.type)) {
                    toast.error('Only .png, .jpg, and .jpeg images are allowed')
                    return
                  }
                  setValue('image', file)
                }}
                onRemove={() => setValue('image', null)}
              />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
        <Button
          variant="ghost"
          onClick={() => navigate('/admin/categories')}
          className="h-12 px-8 rounded-xl font-bold text-gray-500 hover:bg-gray-100 transition-all text-center flex items-center gap-2"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit(onSubmit)}
          disabled={isLoading || !!errors.name}
          className="h-12 px-8 bg-gray-900 hover:bg-black text-white font-bold rounded-xl shadow-lg transition-all active:scale-[0.98] text-center flex items-center gap-2"
        >
          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {isEdit ? 'Update Title Category' : 'Create Title Category'}
        </Button>
      </div>
    </div>
  )
}
