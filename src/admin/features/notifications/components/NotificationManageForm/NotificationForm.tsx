import { useMemo, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Save, X, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Card } from '@/components/ui/card'
import ImageUpload from '@/admin/components/shared/ImageUpload'
import { getUsers, type User } from '@/admin/features/users/api/user.api'
import { useForm, Controller, FormProvider } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { notificationSchema, type NotificationFormValues } from '../../schemas/notification.schema'

interface NotificationFormProps {
  initialData?: Partial<NotificationFormValues>
  onSubmit: (data: NotificationFormValues) => void
  isLoading?: boolean
}

interface SelectedUser {
  id: string
  name: string
}

export default function NotificationForm({
  initialData,
  onSubmit,
  isLoading = false,
}: NotificationFormProps) {
  const navigate = useNavigate()

  const methods = useForm<NotificationFormValues>({
    resolver: zodResolver(notificationSchema),
    defaultValues: {
      title: initialData?.title || '',
      message: initialData?.message || '',
      sentAt: initialData?.sentAt || '',
      image: initialData?.image || null,
      audience: initialData?.audience || 'all',
      selectedUsers: initialData?.selectedUsers || [],
    },
  })

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = methods

  const audience = watch('audience')
  const selectedUsers = watch('selectedUsers')

  // Local state to keep track of names for UI
  const [selectedUsersInfo, setSelectedUsersInfo] = useState<SelectedUser[]>([])

  const [userSearch, setUserSearch] = useState('')
  const [availableUsers, setAvailableUsers] = useState<User[]>([])
  const [usersLoading, setUsersLoading] = useState(false)

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null

    if (audience === 'selected' && userSearch.trim()) {
      timer = setTimeout(async () => {
        try {
          setUsersLoading(true)
          const dataValue = await getUsers(userSearch)
          setAvailableUsers(dataValue.users)
        } catch (err) {
          console.error('Failed to fetch users:', err)
        } finally {
          setUsersLoading(false)
        }
      }, 500)
    } else if (!userSearch.trim()) {
      setAvailableUsers([])
    }

    return () => {
      if (timer) clearTimeout(timer)
    }
  }, [audience, userSearch])

  const suggestions = useMemo(() => {
    return availableUsers.filter((user) => !selectedUsers.includes(user.id))
  }, [availableUsers, selectedUsers])

  const addUser = (user: User) => {
    setValue('selectedUsers', [...selectedUsers, user.id], { shouldValidate: true })
    setSelectedUsersInfo((prev) => [...prev, { id: user.id, name: user.name }])
    setUserSearch('')
  }

  const removeUser = (userId: string) => {
    setValue(
      'selectedUsers',
      selectedUsers.filter((id) => id !== userId),
      { shouldValidate: true }
    )
    setSelectedUsersInfo((prev) => prev.filter((u) => u.id !== userId))
  }

  return (
    <div className=" mx-auto pb-20">
      <div className="flex items-center gap-3 mb-5">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => navigate('/admin/notifications')}
          className="hover:bg-gray-100"
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Send Notification</h1>
          <p className="text-gray-500 mt-1">Create a notification and send it to users.</p>
        </div>
      </div>

      <Card className="p-6 rounded-3xl border border-gray-100 shadow-sm bg-white/80">
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <Label htmlFor="title" className="text-sm font-bold text-gray-700 mb-1 block">
                Notification Title
              </Label>
              <Input
                id="title"
                {...register('title')}
                placeholder="Subject"
                className={`h-11 ${errors.title ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
              />
              {errors.title && (
                <p className="text-red-500 text-xs mt-1 font-medium">{errors.title.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="message" className="text-sm font-bold text-gray-700 mb-1 block">
                Message
              </Label>
              <Textarea
                id="message"
                {...register('message')}
                placeholder="Type notification message"
                className={`min-h-[130px] ${
                  errors.message ? 'border-red-500 focus-visible:ring-red-500' : ''
                }`}
              />
              {errors.message && (
                <p className="text-red-500 text-xs mt-1 font-medium">{errors.message.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="sentAt" className="text-sm font-bold text-gray-700 mb-1 block">
                Send At (Optional)
              </Label>
              <Input id="sentAt" type="datetime-local" {...register('sentAt')} className="h-11" />
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-bold text-gray-700 mb-1 block">
                Upload Image (Optional)
              </Label>
              <Controller
                name="image"
                control={control}
                render={({ field }) => (
                  <ImageUpload
                    value={field.value}
                    onChange={field.onChange}
                    onRemove={() => field.onChange(null)}
                    label="Notification"
                  />
                )}
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-bold text-gray-700 mb-1 block">Audience</Label>
                  <p className="text-xs text-gray-500">
                    Toggle on to send to all users, off for selected users.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-gray-600">Selected</span>
                  <Controller
                    name="audience"
                    control={control}
                    render={({ field }) => (
                      <Switch
                        checked={field.value === 'all'}
                        onCheckedChange={(checked: boolean) =>
                          field.onChange(checked ? 'all' : 'selected')
                        }
                      />
                    )}
                  />
                  <span className="text-xs font-medium text-gray-600">All</span>
                </div>
              </div>
            </div>

            {audience === 'selected' && (
              <div>
                <Label htmlFor="userSearch" className="text-sm font-bold text-gray-700 mb-1 block">
                  Target Users (type and select)
                </Label>
                <Input
                  id="userSearch"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      const first = suggestions[0]
                      if (first) addUser(first)
                    }
                  }}
                  placeholder={usersLoading ? 'Loading users...' : 'Type user name...'}
                  disabled={usersLoading}
                  className={`h-11 ${
                    errors.selectedUsers ? 'border-red-500 focus-visible:ring-red-500' : ''
                  }`}
                />
                {errors.selectedUsers && (
                  <p className="text-red-500 text-xs mt-1 font-medium">
                    {errors.selectedUsers.message}
                  </p>
                )}
                {usersLoading && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Searching users...</span>
                  </div>
                )}
                {suggestions.length > 0 && (
                  <div className="bg-white border border-gray-200 rounded-xl mt-2 p-2 max-h-44 overflow-auto shadow-lg relative z-10">
                    {suggestions.map((user) => (
                      <button
                        key={user.id}
                        type="button"
                        onClick={() => addUser(user)}
                        className="w-full text-left px-2 py-1.5 rounded-md hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex flex-col">
                          <span className="font-medium text-gray-900">{user.name}</span>
                          <span className="text-xs text-gray-500">{user.email}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
                <div className="flex flex-wrap gap-2 mt-3">
                  {selectedUsersInfo.length === 0 && (
                    <p className="text-xs text-gray-400">
                      No users selected yet. Start typing names above.
                    </p>
                  )}
                  {selectedUsersInfo.map((user) => (
                    <span
                      key={user.id}
                      className="inline-flex items-center rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-xs font-semibold text-blue-700 shadow-sm animate-in zoom-in-95 duration-200"
                    >
                      {user.name}
                      <button
                        type="button"
                        onClick={() => removeUser(user.id)}
                        className="ml-2 text-blue-400 hover:text-red-500 transition-colors"
                      >
                        <X size={14} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-4 justify-end pt-3">
              <Button
                type="button"
                variant="ghost"
                onClick={() => navigate('/admin/notifications')}
                className="h-11 px-6 text-base font-medium rounded-xl hover:bg-gray-100 transition-all duration-200"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-gray-900 text-white h-11 px-8 text-base font-medium rounded-xl shadow-md hover:shadow-lg transition-all duration-200 active:scale-95"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Send Notification
                  </>
                )}
              </Button>
            </div>
          </form>
        </FormProvider>
      </Card>
    </div>
  )
}
