import { ImageIcon } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import ImageUpload from '@/admin/components/shared/ImageUpload'

interface BrandAssetSectionProps {
  image: File | string | null
  onImageChange: (image: File | string | null) => void
}

export function BrandAssetSection({ image, onImageChange }: BrandAssetSectionProps) {
  return (
    <Card className="border-gray-100 shadow-sm rounded-2xl overflow-hidden ring-1 ring-gray-900/5 text-black ">
      <CardHeader className="bg-amber-50/50 border-b border-amber-100">
        <CardTitle className="text-sm font-bold uppercase tracking-widest text-amber-700 flex items-center gap-2">
          <ImageIcon size={16} />
          Brand Assets
        </CardTitle>
      </CardHeader>
      <CardContent className="p-8">
        <ImageUpload
          value={image}
          onChange={(file) => onImageChange(file)}
          onRemove={() => onImageChange(null)}
          label="Upload Brand Logo"
          description="Recommended: 200x200px PNG or SVG"
        />
      </CardContent>
    </Card>
  )
}
