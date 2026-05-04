import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDebounce } from '@/hooks/useDebounce'
import { useRewards } from '../hooks/useRewards'
import RewardHeader from '../components/RewardManagePage/RewardHeader'
import RewardFilter from '../components/RewardManagePage/RewardFilter'
import RewardList from '../components/RewardManagePage/RewardList'
import SpinHistoryList from '../components/RewardManagePage/SpinHistoryList'
import SpinHistoryFilter from '../components/RewardManagePage/SpinHistoryFilter'
import SpinLimitCard from '../components/RewardManagePage/SpinLimitCard'
import RewardPagination from '../components/RewardManagePage/RewardPagination'
import { useSpinHistory } from '../hooks/useRewards'
import { Tabs, TabsContent } from '@/components/ui/tabs'

export default function RewardManagePage() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<'rewards' | 'history'>('rewards')

  // Rewards state
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [rewardPage, setRewardPage] = useState(1)
  const rewardLimit = 5

  // History state
  const [historySearch, setHistorySearch] = useState('')
  const [historyStatus, setHistoryStatus] = useState('all')
  const [historyPage, setHistoryPage] = useState(1)
  const historyLimit = 10

  const debouncedSearch = useDebounce(searchTerm, 500)
  const debouncedHistorySearch = useDebounce(historySearch, 500)

  const { data, isLoading } = useRewards(debouncedSearch, statusFilter)
  const { data: historyData, isLoading: isHistoryLoading } = useSpinHistory(
    debouncedHistorySearch,
    historyStatus
  )

  const handleSearchChange = (val: string) => {
    setSearchTerm(val)
    setRewardPage(1)
  }

  const handleStatusChange = (val: string) => {
    setStatusFilter(val)
    setRewardPage(1)
  }

  const handleHistorySearchChange = (val: string) => {
    setHistorySearch(val)
    setHistoryPage(1)
  }

  const handleHistoryStatusChange = (val: string) => {
    setHistoryStatus(val)
    setHistoryPage(1)
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <RewardHeader
        onAdd={() => navigate('/admin/rewards/add')}
        currentView={activeTab}
        onViewChange={(v) => setActiveTab(v)}
      />

      <Tabs
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as 'rewards' | 'history')}
        className="w-full"
      >
        <TabsContent value="rewards" className="space-y-6 mt-0">
          <SpinLimitCard />

          <RewardFilter
            searchTerm={searchTerm}
            onSearchChange={handleSearchChange}
            statusFilter={statusFilter}
            onStatusChange={handleStatusChange}
          />

          {(() => {
            const rawRewards = data?.data || []
            const totalCount = rawRewards.length
            const totalPages = Math.ceil(totalCount / rewardLimit)
            const paginatedRewards = rawRewards.slice(
              (rewardPage - 1) * rewardLimit,
              rewardPage * rewardLimit
            )

            return (
              <>
                <RewardList
                  rewards={paginatedRewards}
                  isLoading={isLoading}
                  onEdit={(id: string) => navigate(`/admin/rewards/edit/${id}`)}
                  page={rewardPage}
                  limit={rewardLimit}
                  totalCount={totalCount}
                />

                {totalPages > 1 && (
                  <RewardPagination
                    currentPage={rewardPage}
                    totalPages={totalPages}
                    onPageChange={setRewardPage}
                    className="mt-6"
                  />
                )}
              </>
            )
          })()}
        </TabsContent>

        <TabsContent value="history" className="mt-0 space-y-6">
          <SpinHistoryFilter
            searchTerm={historySearch}
            onSearchChange={handleHistorySearchChange}
            statusFilter={historyStatus}
            onStatusChange={handleHistoryStatusChange}
          />
          {(() => {
            const rawHistory = historyData?.data || []
            const totalCount = rawHistory.length
            const totalPages = Math.ceil(totalCount / historyLimit)
            const paginatedHistory = rawHistory.slice(
              (historyPage - 1) * historyLimit,
              historyPage * historyLimit
            )

            return (
              <>
                <SpinHistoryList
                  history={paginatedHistory}
                  isLoading={isHistoryLoading}
                  page={historyPage}
                  limit={historyLimit}
                  totalCount={totalCount}
                />

                {totalPages > 1 && (
                  <RewardPagination
                    currentPage={historyPage}
                    totalPages={totalPages}
                    onPageChange={setHistoryPage}
                    className="mt-6"
                  />
                )}
              </>
            )
          })()}
        </TabsContent>
      </Tabs>
    </div>
  )
}
