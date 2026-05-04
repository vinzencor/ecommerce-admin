import { Trash2, Plus } from 'lucide-react'
import {
  useFieldArray,
  useWatch,
  type Control,
  type FieldErrors,
  type UseFormRegister,
} from 'react-hook-form'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import type { ProductFormValues } from '../../schemas/product.schema'

interface SpecsStepProps {
  register: UseFormRegister<ProductFormValues>
  errors: FieldErrors<ProductFormValues>
  control: Control<ProductFormValues>
}

export default function SpecsStep({ register, errors, control }: SpecsStepProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'highlights',
  })

  const highlights = useWatch({
    control,
    name: 'highlights',
  })

  const lastHighlight = highlights[highlights.length - 1]
  const isLastHighlightEmpty = !lastHighlight?.label?.trim() || !lastHighlight?.value?.trim()

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label className="text-xs font-black uppercase tracking-widest text-gray-400">
            Product Highlights
          </Label>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => append({ label: '', value: '' })}
            disabled={isLastHighlightEmpty}
            className="h-8 rounded-lg border-gray-200 hover:bg-gray-900 hover:text-white transition-all flex items-center gap-1.5 font-bold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus size={14} />
            Add New
          </Button>
        </div>

        <div className="space-y-3">
          {fields.map((field, index) => (
            <div
              key={field.id}
              className="flex flex-col md:flex-row gap-3 animate-in slide-in-from-top-2 duration-300"
            >
              <div className="flex-1">
                <Input
                  {...register(`highlights.${index}.label`)}
                  placeholder="Key (e.g. Material)"
                  className="h-11 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
                />
              </div>
              <div className="flex-1">
                <Input
                  {...register(`highlights.${index}.value`)}
                  placeholder="Value (e.g. Italian Leather)"
                  className="h-11 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
                />
              </div>
              {fields.length > 1 && (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => remove(index)}
                  className="h-11 w-11 p-0 rounded-xl text-red-500 hover:bg-red-50 shrink-0"
                >
                  <Trash2 size={18} />
                </Button>
              )}
            </div>
          ))}
        </div>

        {errors.highlights && !Array.isArray(errors.highlights) && (
          <p className="text-red-500 text-[10px] font-bold uppercase">
            {errors.highlights.message}
          </p>
        )}
      </div>
      <div className="w-full md:w-1/2 space-y-2">
        <Label className="text-xs font-bold uppercase tracking-widest text-gray-400">
          Tax Percentage (%)
        </Label>
        <Input
          type="number"
          {...register('taxPercentage', { valueAsNumber: true })}
          placeholder="18"
          className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all"
        />
        {errors.taxPercentage && (
          <p className="text-red-500 text-[10px] font-bold uppercase">
            {errors.taxPercentage.message}
          </p>
        )}
      </div>
    </div>
  )
}
