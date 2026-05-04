import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2, ArrowLeft, Save } from 'lucide-react'
import { Switch } from '@radix-ui/react-switch'
import { faqSchema, type FAQFormValues } from '../schemas/cms.schema'
import { useFaq, useUpdateFaq, useCreateFaq } from '../hooks/useCMS'

export default function AddEditFaqPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditing = Boolean(id && id !== 'new')

  const { data: faq, isLoading } = useFaq(isEditing ? id! : '')
  const { mutate: updateFaq, isPending: isUpdating } = useUpdateFaq()
  const { mutate: createFaq, isPending: isCreating } = useCreateFaq()

  const isPending = isUpdating || isCreating

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<FAQFormValues>({
    resolver: zodResolver(faqSchema),
    defaultValues: {
      type: 'customer',
      question: '',
      answer: '',
      isActive: true,
    },
  })

  useEffect(() => {
    if (faq && isEditing) {
      reset({
        type: faq.type,
        question: faq.question,
        answer: faq.answer,
        isActive: faq.isActive,
      })
    }
  }, [faq, isEditing, reset])

  const onSubmit = (data: FAQFormValues) => {
    if (isEditing) {
      updateFaq(
        { id: id!, data },
        {
          onSuccess: () => navigate('/admin/cms/faqs'),
        }
      )
    } else {
      createFaq(data, {
        onSuccess: () => navigate('/admin/cms/faqs'),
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
          onClick={() => navigate('/admin/cms/faqs')}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            {isEditing ? 'Edit FAQ' : 'Add New FAQ'}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {isEditing
              ? 'Update frequently asked question details'
              : 'Create a new question and answer pair'}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">FAQ Type</label>
            <select
              {...register('type')}
              className="w-full md:w-1/2 px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all appearance-none bg-white text-gray-700"
            >
              <option value="customer">Customer FAQ</option>
              <option value="vendor">Vendor FAQ</option>
            </select>
            {errors.type && <p className="text-red-500 text-xs">{errors.type.message}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Question</label>
            <input
              {...register('question')}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400"
              placeholder="e.g. How can I return an item?"
            />
            {errors.question && <p className="text-red-500 text-xs">{errors.question.message}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Answer</label>
            <textarea
              {...register('answer')}
              rows={6}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 resize-y text-gray-700"
              placeholder="Enter the answer here..."
            />
            {errors.answer && <p className="text-red-500 text-xs">{errors.answer.message}</p>}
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
                FAQ Status
              </label>
              <span className="text-xs text-gray-500">Turn off to hide this FAQ from users</span>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              disabled={isPending}
              className="px-6 py-2.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 disabled:opacity-50 flex items-center gap-2 font-medium transition-colors"
            >
              {isPending ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              {isEditing ? 'Save Changes' : 'Create FAQ'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
