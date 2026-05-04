import { useState } from 'react'
import { Search, Filter, RotateCcw } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export default function SupportPage() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All Status')
  const [priority, setPriority] = useState('All Priority')

  const resetFilters = () => {
    setSearch('')
    setStatus('All Status')
    setPriority('All Priority')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="px-1 pt-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Support Management</h1>
            <p className="text-gray-500 mt-1">Manage and respond to customer support tickets</p>
          </div>
        </div>
      </div>

      {/* Filter */}
      <Card className="p-4 rounded-2xl border border-gray-200 shadow-sm bg-white">
        <div className="flex flex-wrap gap-3 items-center">
          {/* Search */}
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by subject or user..."
              className="pl-9 h-11"
            />
          </div>

          {/* Status Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="h-11 flex items-center gap-2">
                <Filter className="w-4 h-4" />
                {status}
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setStatus('All Status')}>
                All Status
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatus('Open')}>Open</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatus('In Progress')}>
                In Progress
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatus('Resolved')}>Resolved</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Priority Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="h-11 flex items-center gap-2">
                <Filter className="w-4 h-4" />
                {priority}
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setPriority('All Priority')}>
                All Priority
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setPriority('Low')}>Low</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setPriority('Medium')}>Medium</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setPriority('High')}>High</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setPriority('Urgent')}>Urgent</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Reset */}
          <Button variant="outline" onClick={resetFilters} className="flex items-center gap-2 h-11">
            <RotateCcw className="w-4 h-4" />
            Reset
          </Button>
        </div>
      </Card>
    </div>
  )
}
