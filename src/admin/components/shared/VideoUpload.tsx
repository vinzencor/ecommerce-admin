import { useEffect, useState } from 'react'
import { X, Upload, Video } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface VideoUploadProps {
  value?: string | File | null
  onChange: (value: File | null) => void
  onRemove: () => void
  label?: string
  accept?: string
  description?: string
}

export default function VideoUpload({
  value,
  onChange,
  onRemove,
  label,
  accept = 'video/*',
  description,
}: VideoUploadProps) {
  const [preview, setPreview] = useState<string | null>(typeof value === 'string' ? value : null)

  useEffect(() => {
    let objectUrl: string | null = null

    if (value instanceof File) {
      objectUrl = URL.createObjectURL(value)
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPreview(objectUrl)
    } else if (typeof value === 'string') {
      setPreview(value)
    } else if (!value) {
      setPreview(null)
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
    <div className="group relative w-full aspect-video rounded-2xl overflow-hidden border-2 border-gray-100 bg-gray-50/50 hover:border-gray-900 transition-all duration-500">
      {preview ? (
        <>
          <video src={preview} className="w-full h-full object-cover" controls />

          {/* Overlay Controls (Positioned at top to not interfere with video controls) */}
          <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <Button
              type="button"
              variant="secondary"
              size="icon"
              className="h-8 w-8 rounded-lg bg-white/90 backdrop-blur-sm text-gray-900 hover:bg-white shadow-sm"
              onClick={() => document.getElementById(`video-input-${label}`)?.click()}
            >
              <Upload className="w-4 h-4" />
            </Button>
            <Button
              type="button"
              variant="destructive"
              size="icon"
              className="h-8 w-8 rounded-lg shadow-sm"
              onClick={onRemove}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          <input
            id={`video-input-${label}`}
            type="file"
            className="hidden"
            accept={accept}
            onChange={handleFileChange}
          />
        </>
      ) : (
        <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer group/label p-6">
          <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-gray-400 group-hover/label:bg-gray-900 group-hover/label:text-white group-hover/label:scale-110 transition-all duration-500 shadow-sm">
            <Video className="w-6 h-6" />
          </div>
          <div className="mt-3 text-center">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest group-hover/label:text-gray-900 transition-colors">
              {label || 'Upload Video'}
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
