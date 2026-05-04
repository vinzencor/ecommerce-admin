import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { HelpCircle, Edit, Loader2, Plus } from 'lucide-react'
import { useFaqs } from '../hooks/useCMS'
import CMSFilter from '../components/CMSFilter'

export default function CMSFaqsPage() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<'customer' | 'vendor'>('customer')
  const { data: faqs = [], isLoading } = useFaqs(activeTab)

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const handleSearchChange = (val: string) => setSearchTerm(val)
  const handleStatusChange = (val: string) => setStatusFilter(val)
  const handleReset = () => {
    setSearchTerm('')
    setStatusFilter('all')
  }

  const filteredFaqs = useMemo(() => {
    return faqs.filter((faq: any) => {
      const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus =
        statusFilter === 'all' ? true : statusFilter === 'active' ? faq.isActive : !faq.isActive
      return matchesSearch && matchesStatus
    })
  }, [faqs, searchTerm, statusFilter])

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20 mt-4 px-2 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">FAQs</h1>
          <p className="text-sm text-gray-500 mt-1">Manage frequently asked questions</p>
        </div>
        <button
          onClick={() => navigate('/admin/cms/faqs/add')}
          className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium transition-colors shadow-sm"
        >
          <Plus size={18} />
          Add FAQ
        </button>
      </div>

      <CMSFilter
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        statusFilter={statusFilter}
        onStatusChange={handleStatusChange}
        onReset={handleReset}
        placeholder={`Search ${activeTab} FAQs...`}
      />

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex border-b border-gray-100">
          <button
            onClick={() => setActiveTab('customer')}
            className={`flex-1 py-4 text-sm font-medium transition-colors ${
              activeTab === 'customer'
                ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/30'
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            Customer FAQs
          </button>
          <button
            onClick={() => setActiveTab('vendor')}
            className={`flex-1 py-4 text-sm font-medium transition-colors ${
              activeTab === 'vendor'
                ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/30'
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            Vendor FAQs
          </button>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center p-20">
            <Loader2 className="animate-spin text-gray-400" size={32} />
          </div>
        ) : (
          <div className="p-4 md:p-6 space-y-4">
            {filteredFaqs.length === 0 ? (
              <div className="text-center py-10 text-gray-500">
                <HelpCircle size={48} className="mx-auto mb-4 text-gray-200" />
                <p>No {activeTab} FAQs found.</p>
              </div>
            ) : (
              filteredFaqs.map((faq: any) => (
                <div
                  key={faq.id}
                  className="p-4 rounded-xl border border-gray-100 bg-gray-50/50 flex flex-col sm:flex-row sm:items-start justify-between gap-4 group hover:bg-white hover:shadow-sm transition-all delay-75"
                >
                  <div className="flex items-start gap-4 flex-1">
                    <div className="p-2.5 bg-blue-100 text-blue-600 rounded-lg shrink-0 mt-1">
                      <HelpCircle size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1 leading-snug">
                        {faq.question}
                      </h3>
                      <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
                        {faq.answer}
                      </p>
                      <div className="mt-3 flex items-center gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase ${
                            faq.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {faq.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0 flex justify-end">
                    <button
                      onClick={() => navigate(`/admin/cms/faqs/edit/${faq.id}`)}
                      className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Edit FAQ"
                    >
                      <Edit size={18} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}
