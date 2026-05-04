import { useState } from 'react'
import { UserCog, UserPlus, ShieldCheck, Users, Lock, AlertCircle, Calendar, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'
import SubadminFilter from '../components/SubadminManagePage/SubadminFilter'
import SubadminList from '../components/SubadminManagePage/SubadminList'
import SubadminPagination from '../components/SubadminManagePage/SubadminPagination'
import { useAllAdmins } from '../hooks/useSubadmin'

export default function SubadminManagePage() {
  const navigate = useNavigate()
  const { data: response, isLoading } = useAllAdmins()
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [page, setPage] = useState(1)
  const limit = 5

  const handleReset = () => {
    setSearchTerm('')
    setRoleFilter('all')
    setStatusFilter('all')
    setPage(1)
  }

  if (isLoading) {
    return (
      <div className="h-96 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
      </div>
    )
  }

  const admins = response?.data || []

  const filteredSubadmins = admins.filter((admin: any) => {
    const matchesSearch =
      admin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      admin.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = roleFilter === 'all' || admin.role === roleFilter
    const matchesStatus = statusFilter === 'all' || 
      (admin.is_active ? 'active' : 'inactive') === statusFilter

    return matchesSearch && matchesRole && matchesStatus
  })

  const totalCount = filteredSubadmins.length
  const totalPages = Math.ceil(totalCount / limit)
  const paginatedSubadmins = filteredSubadmins.slice((page - 1) * limit, page * limit)

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gray-900 rounded-2xl shadow-lg shadow-gray-200">
            <UserCog className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Subadmin Management</h1>
            <p className="text-gray-500 font-medium">
              Manage administrative access and permissions
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Date Range Filter */}
          <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-xl px-3 h-12 shadow-sm shrink-0">
            <Calendar size={14} className="text-gray-400 mr-1" />
            <input
              type="date"
              className="bg-transparent border-none text-gray-600 font-semibold text-xs focus:outline-none focus:ring-0 w-[95px] p-0"
              title="Start Date"
            />
            <span className="text-gray-300 font-medium">-</span>
            <input
              type="date"
              className="bg-transparent border-none text-gray-600 font-semibold text-xs focus:outline-none focus:ring-0 w-[95px] p-0"
              title="End Date"
            />
          </div>

          <Button
            onClick={() => navigate('/admin/subadmins/add')}
            className="h-12 px-6 bg-gray-900 hover:bg-black text-white font-bold rounded-xl shadow-[0_8px_20px_rgba(0,0,0,0.1)] transition-all active:scale-[0.98]"
          >
            <UserPlus size={18} className="mr-2" />
            Add New Subadmin
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Total Subadmins',
            value: '12',
            icon: Users,
            trend: 'Active admins',
            color: 'gray',
          },
          {
            label: 'Active Now',
            value: '8',
            icon: ShieldCheck,
            trend: 'Live sessions',
            color: 'green',
          },
          {
            label: 'Roles Defined',
            value: '4',
            icon: Lock,
            trend: 'Permissions set',
            color: 'gray',
          },
          {
            label: 'Pending Invites',
            value: '3',
            icon: AlertCircle,
            trend: 'Awaiting setup',
            color: 'amber',
          },
        ].map((stat, idx) => {
          const Icon = stat.icon
          return (
            <div
              key={idx}
              className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden group"
            >
              <div
                className={`absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity`}
              >
                <Icon size={64} />
              </div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
                {stat.label}
              </p>
              <div className="flex items-end gap-2">
                <p className={`text-2xl font-bold text-gray-900`}>{stat.value}</p>
                <p className={`text-[10px] font-bold mb-1 text-${stat.color}-600`}>{stat.trend}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Filters */}
      <SubadminFilter
        searchTerm={searchTerm}
        setSearchTerm={(val: string) => {
          setSearchTerm(val)
          setPage(1)
        }}
        roleFilter={roleFilter}
        setRoleFilter={(val: string) => {
          setRoleFilter(val)
          setPage(1)
        }}
        statusFilter={statusFilter}
        setStatusFilter={(val: string) => {
          setStatusFilter(val)
          setPage(1)
        }}
        onReset={handleReset}
      />

      {/* List */}
      <SubadminList
        subadmins={paginatedSubadmins}
        page={page}
        limit={limit}
        totalCount={totalCount}
      />

      {totalPages > 1 && (
        <SubadminPagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      )}
    </div>
  )
}
