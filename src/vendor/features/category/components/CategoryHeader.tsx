interface CategoryHeaderProps {
  title: string
  subtitle: string
}

export default function CategoryHeader({ title, subtitle }: CategoryHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">{title}</h1>
        <p className="text-gray-500 font-medium">{subtitle}</p>
      </div>
    </div>
  )
}
