import { useEffect, useState } from 'react'
import { X, Upload, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ImageUploadProps {
  value?: string | File | null
  onChange: (value: File | null) => void
  onRemove: () => void
  label?: string
  accept?: string
  description?: string
}

export default function ImageUpload({
  value,
  onChange,
  onRemove,
  label,
  accept = 'image/*',
  description,
}: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(typeof value === 'string' ? value : null)
  const [isImage, setIsImage] = useState<boolean>(true)

  useEffect(() => {
    let objectUrl: string | null = null

    if (value instanceof File) {
      if (value.type.startsWith('image/')) {
        objectUrl = URL.createObjectURL(value)
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setPreview(objectUrl)
        setIsImage(true)
      } else {
        setPreview(value.name)
        setIsImage(false)
      }
    } else if (typeof value === 'string') {
      setPreview(value)
      setIsImage(true)
    } else if (!value) {
      setPreview(null)
      setIsImage(true)
    }

    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl)
      }
    }
  }, [value])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onChange(file)
    }
  }

  return (
    <div className="group relative w-full aspect-square md:aspect-auto md:h-48 rounded-2xl overflow-hidden border-2 border-gray-100 bg-gray-50/50 hover:border-gray-900 transition-all duration-500">
      {preview ? (
        <>
          {isImage ? (
            <img src={preview} alt="Preview" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gray-50 gap-2">
              <FileText className="w-12 h-12 text-gray-400" />
              <p className="text-[10px] font-bold text-gray-500 px-4 text-center truncate w-full">
                {preview}
              </p>
            </div>
          )}

          {/* Overlay Controls */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center gap-3">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="h-9 px-4 rounded-xl font-bold bg-white text-gray-900 hover:bg-gray-100 shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
              onClick={() => document.getElementById(`file-input-${label}`)?.click()}
            >
              <Upload className="w-4 h-4 mr-2" />
              Change
            </Button>
            <Button
              type="button"
              variant="destructive"
              size="sm"
              className="h-9 px-4 rounded-xl font-bold transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75"
              onClick={onRemove}
            >
              <X className="w-4 h-4 mr-2" />
              Remove
            </Button>
          </div>
          <input
            id={`file-input-${label}`}
            type="file"
            className="hidden"
            accept={accept}
            onChange={handleFileChange}
          />
        </>
      ) : (
        <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer group/label">
          <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-gray-400 group-hover/label:bg-gray-900 group-hover/label:text-white group-hover/label:scale-110 transition-all duration-500 shadow-sm">
            <Upload className="w-6 h-6" />
          </div>
          <div className="mt-3 text-center">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest group-hover/label:text-gray-900 transition-colors">
              {label || 'Upload'}
            </p>
            {description && (
              <p className="mt-1 text-[9px] font-medium text-gray-400">{description}</p>
            )}
          </div>
          <input type="file" className="hidden" accept={accept} onChange={handleFileChange} />
        </label>
      )}
    </div>
  )
}
