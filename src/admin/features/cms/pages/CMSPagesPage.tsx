import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { FileText, Edit, Loader2, Plus, Trash2 } from 'lucide-react'
import { usePages, useDeletePage } from '../hooks/useCMS'
import CMSFilter from '../components/CMSFilter'

export default function CMSPagesPage() {
  const navigate = useNavigate()
  const { data: pages = [], isLoading } = usePages()

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const { mutate: deletePage } = useDeletePage()

  const handleSearchChange = (val: string) => setSearchTerm(val)
  const handleStatusChange = (val: string) => setStatusFilter(val)
  const handleReset = () => {
    setSearchTerm('')
    setStatusFilter('all')
  }

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this page?')) {
      deletePage(id)
    }
  }

  const filteredPages = useMemo(() => {
    return pages.filter((page: any) => {
      const matchesSearch = page.title.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus =
        statusFilter === 'all' ? true : statusFilter === 'active' ? page.isActive : !page.isActive
      return matchesSearch && matchesStatus
    })
  }, [pages, searchTerm, statusFilter])

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20 mt-4 px-2 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Pages</h1>
          <p className="text-sm text-gray-500 mt-1">Manage static informational pages</p>
        </div>
        <button
          onClick={() => navigate('/admin/cms/pages/add')}
          className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium transition-colors shadow-sm"
        >
          <Plus size={18} />
          Add Page
        </button>
      </div>

      <CMSFilter
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        statusFilter={statusFilter}
        onStatusChange={handleStatusChange}
        onReset={handleReset}
        placeholder="Search pages by title..."
      />

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {isLoading ? (
          <div className="flex justify-center items-center p-20">
            <Loader2 className="animate-spin text-gray-400" size={32} />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 border-b border-gray-100 text-gray-600 font-medium">
                <tr>
                  <th className="px-6 py-4">Page Title</th>
                  <th className="px-6 py-4">Slug</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredPages.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                      No pages found.
                    </td>
                  </tr>
                ) : (
                  filteredPages.map((page: any) => (
                    <tr key={page.id} className="hover:bg-gray-50/50 transition-colors group">
                      <td className="px-6 py-4 font-medium text-gray-900 flex items-center gap-3">
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                          <FileText size={18} />
                        </div>
                        {page.title}
                      </td>
                      <td className="px-6 py-4 text-gray-500">/{page.slug}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            page.isActive
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {page.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => navigate(`/admin/cms/pages/edit/${page.id}`)}
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit Page"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(page.id)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors ml-1"
                          title="Delete Page"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
