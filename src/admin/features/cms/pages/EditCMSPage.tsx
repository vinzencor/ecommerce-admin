import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2, ArrowLeft, Save } from 'lucide-react'
import { Switch } from '@radix-ui/react-switch'
import { pageSchema, type PageFormValues } from '../schemas/cms.schema'
import { useCMSPage, useUpdatePage, useCreatePage } from '../hooks/useCMS'

export default function EditCMSPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditing = Boolean(id && id !== 'new')

  const { data: page, isLoading } = useCMSPage(isEditing ? id! : '')
  const { mutate: updatePage, isPending: isUpdating } = useUpdatePage()
  const { mutate: createPage, isPending: isCreating } = useCreatePage()

  const isPending = isUpdating || isCreating

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<PageFormValues>({
    resolver: zodResolver(pageSchema),
    defaultValues: {
      title: '',
      slug: '',
      content: '',
      isActive: true,
    },
  })

  useEffect(() => {
    if (page && isEditing) {
      reset({
        title: page.title,
        slug: page.slug,
        content: page.content,
        isActive: page.isActive,
      })
    }
  }, [page, isEditing, reset])

  const onSubmit = (data: PageFormValues) => {
    if (isEditing) {
      updatePage(
        { id: id!, data },
        {
          onSuccess: () => navigate('/admin/cms/pages'),
        }
      )
    } else {
      createPage(data, {
        onSuccess: () => navigate('/admin/cms/pages'),
      })
    }
  }

  if (isLoading && isEditing) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <Loader2 className="animate-spin text-gray-400" size={32} />
      </div>
    )
  }

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20 mt-4 px-2 max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate('/admin/cms/pages')}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            {isEditing ? 'Edit Page' : 'Create Page'}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {isEditing
              ? `Update content for ${page?.title || 'this page'}`
              : 'Add a new informative page'}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Page Title</label>
              <input
                {...register('title')}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400"
                placeholder="e.g. About Us"
              />
              {errors.title && <p className="text-red-500 text-xs">{errors.title.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">URL Slug</label>
              <input
                {...register('slug')}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400"
                placeholder="e.g. about-us"
              />
              {errors.slug && <p className="text-red-500 text-xs">{errors.slug.message}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Content</label>
            <textarea
              {...register('content')}
              rows={12}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 resize-y font-mono text-sm"
              placeholder="Enter page content here..."
            />
            {errors.content && <p className="text-red-500 text-xs">{errors.content.message}</p>}
          </div>

          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100/50">
            <Controller
              name="isActive"
              control={control}
              render={({ field }) => (
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  className={`w-11 h-6 rounded-full relative transition-colors ${
                    field.value ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`block w-4 h-4 bg-white rounded-full transition-transform absolute top-1 ${
                      field.value ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </Switch>
              )}
            />
            <div>
              <label className="text-sm font-medium text-gray-900 block cursor-pointer">
                Page Visibility
              </label>
              <span className="text-xs text-gray-500">
                Turn off to hide this page from public viewing
              </span>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              disabled={isPending}
              className="px-6 py-2.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 disabled:opacity-50 flex items-center gap-2 font-medium transition-colors"
            >
              {isPending ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              {isEditing ? 'Save Changes' : 'Create Page'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
